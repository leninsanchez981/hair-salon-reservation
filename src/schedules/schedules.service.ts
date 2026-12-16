import { Injectable,NotFoundException,BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateScheduleDto } from './dto/create-schedule.dto.js';
import { UpdateScheduleDto } from './dto/update-schedule.dto.js';
@Injectable()
export class SchedulesService {
  constructor(private readonly prisma:PrismaService) {}
  private validateTimes(start?:Date,end?:Date) {
    if(start && end && start.getTime()>=end.getTime()) throw new BadRequestException('La hora de inicio debe ser anterior a la hora de fin');
  }
  async create(dto:CreateScheduleDto) {
    this.validateTimes(dto.startTime,dto.endTime);
    const employee=await this.prisma.employee.findFirst({where:{id:dto.employeeId,deletedAt:null,active:true},select:{id:true}});
    if(!employee) throw new NotFoundException('El empleado no existe o estÃ¡ inactivo');
    return this.prisma.schedule.create({data:dto,select:{id:true,employeeId:true,dayOfWeek:true,startTime:true,endTime:true,active:true,createdAt:true}});
  }
  findAll() {
    return this.prisma.schedule.findMany({where:{deletedAt:null},select:{id:true,employeeId:true,dayOfWeek:true,startTime:true,endTime:true,active:true,employee:{select:{id:true,fullName:true}}},orderBy:[{employeeId:'asc'},{dayOfWeek:'asc'},{startTime:'asc'}]});
  }
  async findOne(id:number) {
    const item=await this.prisma.schedule.findFirst({where:{id,deletedAt:null},select:{id:true,employeeId:true,dayOfWeek:true,startTime:true,endTime:true,active:true,createdAt:true,updatedAt:true}});
    if(!item) throw new NotFoundException(`No existe el horario con ID ${id}`);
    return item;
  }
  async update(id:number,dto:UpdateScheduleDto) {
    const current=await this.findOne(id);
    this.validateTimes(dto.startTime ?? current.startTime,dto.endTime ?? current.endTime);
    if(dto.employeeId!==undefined) {
      const employee=await this.prisma.employee.findFirst({where:{id:dto.employeeId,deletedAt:null,active:true},select:{id:true}});
      if(!employee) throw new NotFoundException('El empleado no existe o estÃ¡ inactivo');
    }
    return this.prisma.schedule.update({where:{id},data:dto,select:{id:true,employeeId:true,dayOfWeek:true,startTime:true,endTime:true,active:true,updatedAt:true}});
  }
  async remove(id:number) {
    await this.findOne(id);
    await this.prisma.schedule.update({where:{id},data:{deletedAt:new Date(),active:false}});
    return {message:'Horario desactivado correctamente',id};
  }
}
