import { ConflictException,Injectable,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePermissionDto } from './dto/create-permission.dto.js';
import { UpdatePermissionDto } from './dto/update-permission.dto.js';
@Injectable()
export class PermissionsService {
  constructor(private readonly prisma:PrismaService) {}
  async create(dto:CreatePermissionDto) {
    try { return await this.prisma.permission.create({data:dto,select:{id:true,name:true,description:true,createdAt:true}}); }
    catch(e) { if(this.code(e,'P2002')) throw new ConflictException('Ya existe un permiso con ese nombre'); throw e; }
  }
  findAll() { return this.prisma.permission.findMany({where:{deletedAt:null},select:{id:true,name:true,description:true,createdAt:true,updatedAt:true},orderBy:{name:'asc'}}); }
  async findOne(id:number) {
    const item=await this.prisma.permission.findFirst({where:{id,deletedAt:null},select:{id:true,name:true,description:true,createdAt:true,updatedAt:true}});
    if(!item) throw new NotFoundException(`No existe el permiso con ID ${id}`); return item;
  }
  async update(id:number,dto:UpdatePermissionDto) {
    await this.findOne(id);
    try { return await this.prisma.permission.update({where:{id},data:dto,select:{id:true,name:true,description:true,updatedAt:true}}); }
    catch(e) { if(this.code(e,'P2002')) throw new ConflictException('Ya existe un permiso con ese nombre'); throw e; }
  }
  async remove(id:number) { await this.findOne(id); await this.prisma.permission.update({where:{id},data:{deletedAt:new Date()}}); return {message:'Permiso desactivado correctamente',id}; }
  private code(e:unknown,c:string) { return typeof e==='object' && e!==null && 'code' in e && e.code===c; }
}
