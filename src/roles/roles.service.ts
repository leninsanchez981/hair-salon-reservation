import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateRoleDto } from './dto/create-role.dto.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';
@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(dto: CreateRoleDto) {
    try { return await this.prisma.role.create({ data: dto, select: { id:true,name:true,description:true,createdAt:true } }); }
    catch (e) { if (this.code(e,'P2002')) throw new ConflictException('Ya existe un rol con ese nombre'); throw e; }
  }
  findAll() { return this.prisma.role.findMany({ where:{deletedAt:null}, select:{id:true,name:true,description:true,createdAt:true,updatedAt:true}, orderBy:{name:'asc'} }); }
  async findOne(id:number) {
    const item = await this.prisma.role.findFirst({where:{id,deletedAt:null},select:{id:true,name:true,description:true,createdAt:true,updatedAt:true}});
    if (!item) throw new NotFoundException(`No existe el rol con ID ${id}`); return item;
  }
  async update(id:number,dto:UpdateRoleDto) {
    await this.findOne(id);
    try { return await this.prisma.role.update({where:{id},data:dto,select:{id:true,name:true,description:true,updatedAt:true}}); }
    catch(e) { if(this.code(e,'P2002')) throw new ConflictException('Ya existe un rol con ese nombre'); throw e; }
  }
  async remove(id:number) { await this.findOne(id); await this.prisma.role.update({where:{id},data:{deletedAt:new Date()}}); return {message:'Rol desactivado correctamente',id}; }
  private code(e:unknown,c:string) { return typeof e==='object' && e!==null && 'code' in e && e.code===c; }
}
