import { Injectable,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateServiceDto } from './dto/create-service.dto.js';
import { UpdateServiceDto } from './dto/update-service.dto.js';
@Injectable()
export class ServicesService {
  constructor(private readonly prisma:PrismaService) {}
  create(dto:CreateServiceDto) {
    return this.prisma.service.create({data:dto,select:{id:true,name:true,description:true,price:true,durationMinutes:true,active:true,createdAt:true}});
  }
  findAll() {
    return this.prisma.service.findMany({where:{deletedAt:null},select:{id:true,name:true,description:true,price:true,durationMinutes:true,active:true,createdAt:true,updatedAt:true},orderBy:{name:'asc'}});
  }
  async findOne(id:number) {
    const item=await this.prisma.service.findFirst({where:{id,deletedAt:null},select:{id:true,name:true,description:true,price:true,durationMinutes:true,active:true,createdAt:true,updatedAt:true}});
    if(!item) throw new NotFoundException(`No existe el servicio con ID ${id}`);
    return item;
  }
  async update(id:number,dto:UpdateServiceDto) {
    await this.findOne(id);
    return this.prisma.service.update({where:{id},data:dto,select:{id:true,name:true,description:true,price:true,durationMinutes:true,active:true,updatedAt:true}});
  }
  async remove(id:number) {
    await this.findOne(id);
    await this.prisma.service.update({where:{id},data:{deletedAt:new Date(),active:false}});
    return {message:'Servicio desactivado correctamente',id};
  }
}
