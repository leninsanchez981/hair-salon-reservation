import { ConflictException,Injectable,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEmployeeServiceDto } from './dto/create-employee-service.dto.js';
@Injectable()
export class EmployeeServicesService {
  constructor(private readonly prisma:PrismaService) {}
  findAll() {
    return this.prisma.employeeService.findMany({select:{employeeId:true,serviceId:true,employee:{select:{id:true,fullName:true}},service:{select:{id:true,name:true,price:true,durationMinutes:true}}},orderBy:[{employeeId:'asc'},{serviceId:'asc'}]});
  }
  async create(dto:CreateEmployeeServiceDto) {
    const [employee,service]=await Promise.all([
      this.prisma.employee.findFirst({where:{id:dto.employeeId,deletedAt:null,active:true},select:{id:true}}),
      this.prisma.service.findFirst({where:{id:dto.serviceId,deletedAt:null,active:true},select:{id:true}})
    ]);
    if(!employee) throw new NotFoundException('El empleado no existe o estÃ¡ inactivo');
    if(!service) throw new NotFoundException('El servicio no existe o estÃ¡ inactivo');
    try { return await this.prisma.employeeService.create({data:{employeeId:dto.employeeId,serviceId:dto.serviceId},select:{employeeId:true,serviceId:true}}); }
    catch(e) { if(this.code(e,'P2002')) throw new ConflictException('El empleado ya tiene asignado ese servicio'); throw e; }
  }
  async remove(employeeId:number,serviceId:number) {
    try { await this.prisma.employeeService.delete({where:{employeeId_serviceId:{employeeId,serviceId}}}); return {message:'Servicio retirado del empleado correctamente',employeeId,serviceId}; }
    catch(e) { if(this.code(e,'P2025')) throw new NotFoundException('No existe esa asignaciÃ³n'); throw e; }
  }
  private code(e:unknown,c:string) { return typeof e==='object' && e!==null && 'code' in e && e.code===c; }
}
