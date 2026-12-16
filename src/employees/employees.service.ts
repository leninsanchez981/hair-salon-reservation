import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';
@Injectable()
export class EmployeesService {
  constructor(private readonly prisma: PrismaService) {}
  create(dto: CreateEmployeeDto) {
    return this.prisma.employee.create({ data: dto, select: { id:true,fullName:true,email:true,phone:true,active:true,createdAt:true } });
  }
  findAll() {
    return this.prisma.employee.findMany({ where:{deletedAt:null}, select:{id:true,fullName:true,email:true,phone:true,active:true,createdAt:true,updatedAt:true}, orderBy:{fullName:'asc'} });
  }
  async findOne(id:number) {
    const item = await this.prisma.employee.findFirst({ where:{id,deletedAt:null}, select:{id:true,fullName:true,email:true,phone:true,active:true,createdAt:true,updatedAt:true} });
    if (!item) throw new NotFoundException(`No existe el empleado con ID ${id}`);
    return item;
  }
  async update(id:number,dto:UpdateEmployeeDto) {
    await this.findOne(id);
    return this.prisma.employee.update({ where:{id}, data:dto, select:{id:true,fullName:true,email:true,phone:true,active:true,updatedAt:true} });
  }
  async remove(id:number) {
    await this.findOne(id);
    await this.prisma.employee.update({where:{id},data:{deletedAt:new Date(),active:false}});
    return {message:'Empleado desactivado correctamente',id};
  }
}
