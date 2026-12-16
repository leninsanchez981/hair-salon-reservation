import { ConflictException,Injectable,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateUserRoleDto } from './dto/create-user-role.dto.js';
@Injectable()
export class UserRolesService {
  constructor(private readonly prisma:PrismaService) {}
  findAll() { return this.prisma.userRole.findMany({select:{id:true,userId:true,roleId:true,createdAt:true,user:{select:{id:true,fullName:true,email:true}},role:{select:{id:true,name:true}}},orderBy:{createdAt:'desc'}}); }
  async create(dto:CreateUserRoleDto) {
    const [u,r]=await Promise.all([
      this.prisma.user.findFirst({where:{id:dto.userId,deletedAt:null},select:{id:true}}),
      this.prisma.role.findFirst({where:{id:dto.roleId,deletedAt:null},select:{id:true}})
    ]);
    if(!u) throw new NotFoundException('El usuario no existe o estÃ¡ desactivado');
    if(!r) throw new NotFoundException('El rol no existe o estÃ¡ desactivado');
    try { return await this.prisma.userRole.create({data:{userId:dto.userId,roleId:dto.roleId},select:{id:true,userId:true,roleId:true,createdAt:true}}); }
    catch(e) { if(this.code(e,'P2002')) throw new ConflictException('El usuario ya tiene asignado ese rol'); throw e; }
  }
  async remove(userId:number,roleId:number) {
    try { await this.prisma.userRole.delete({where:{userId_roleId:{userId,roleId}}}); return {message:'Rol retirado del usuario correctamente',userId,roleId}; }
    catch(e) { if(this.code(e,'P2025')) throw new NotFoundException('No existe esa asignaciÃ³n de rol'); throw e; }
  }
  private code(e:unknown,c:string) { return typeof e==='object' && e!==null && 'code' in e && e.code===c; }
}
