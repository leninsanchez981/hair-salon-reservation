import { ConflictException,Injectable,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateRolePermissionDto } from './dto/create-role-permission.dto.js';
@Injectable()
export class RolePermissionsService {
  constructor(private readonly prisma:PrismaService) {}
  findAll() { return this.prisma.rolePermission.findMany({select:{roleId:true,permissionId:true,role:{select:{id:true,name:true}},permission:{select:{id:true,name:true}}},orderBy:[{roleId:'asc'},{permissionId:'asc'}]}); }
  async create(dto:CreateRolePermissionDto) {
    const [r,p]=await Promise.all([
      this.prisma.role.findFirst({where:{id:dto.roleId,deletedAt:null},select:{id:true}}),
      this.prisma.permission.findFirst({where:{id:dto.permissionId,deletedAt:null},select:{id:true}})
    ]);
    if(!r) throw new NotFoundException('El rol no existe o estÃ¡ desactivado');
    if(!p) throw new NotFoundException('El permiso no existe o estÃ¡ desactivado');
    try { return await this.prisma.rolePermission.create({data:{roleId:dto.roleId,permissionId:dto.permissionId},select:{roleId:true,permissionId:true}}); }
    catch(e) { if(this.code(e,'P2002')) throw new ConflictException('Ese permiso ya estÃ¡ asignado al rol'); throw e; }
  }
  async remove(roleId:number,permissionId:number) {
    try { await this.prisma.rolePermission.delete({where:{roleId_permissionId:{roleId,permissionId}}}); return {message:'Permiso retirado del rol correctamente',roleId,permissionId}; }
    catch(e) { if(this.code(e,'P2025')) throw new NotFoundException('No existe esa asignaciÃ³n de permiso'); throw e; }
  }
  private code(e:unknown,c:string) { return typeof e==='object' && e!==null && 'code' in e && e.code===c; }
}
