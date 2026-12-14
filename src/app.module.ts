import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';

import { UsersModule } from './modules/users/users.module.js';
import { RolesModule } from './modules/roles/roles.module.js';
import { PermissionsModule } from './modules/permissions/permissions.module.js';
import { UserRolesModule } from './modules/user-roles/user-roles.module.js';
import { RolePermissionsModule } from './modules/role-permissions/role-permissions.module.js';
import { EmployeesModule } from './modules/employees/employees.module.js';
import { ServicesModule } from './modules/services/services.module.js';
import { EmployeeServicesModule } from './modules/employee-services/employee-services.module.js';
import { SchedulesModule } from './modules/schedules/schedules.module.js';
import { ReservationsModule } from './modules/reservations/reservations.module.js';
import { PaymentsModule } from './modules/payments/payments.module.js';
import { CancellationsModule } from './modules/cancellations/cancellations.module.js';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module.js';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    UsersModule,
    RolesModule,
    PermissionsModule,
    UserRolesModule,
    RolePermissionsModule,
    EmployeesModule,
    ServicesModule,
    EmployeeServicesModule,
    SchedulesModule,
    ReservationsModule,
    PaymentsModule,
    CancellationsModule,
    AuditLogsModule,

  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}