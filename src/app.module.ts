import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { RolesModule } from './roles/roles.module.js';
import { PermissionsModule } from './permissions/permissions.module.js';
import { UserRolesModule } from './user-roles/user-roles.module.js';
import { RolePermissionsModule } from './role-permissions/role-permissions.module.js';
import { EmployeesModule } from './employees/employees.module.js';
import { ServicesModule } from './services/services.module.js';
import { EmployeeServicesModule } from './employee-services/employee-services.module.js';
import { SchedulesModule } from './schedules/schedules.module.js';
import { ReservationsModule } from './reservations/reservations.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { CancellationsModule } from './cancellations/cancellations.module.js';
import { AuditLogsModule } from './audit-logs/audit-logs.module.js';

@Module({
  imports: [UsersModule, RolesModule, PermissionsModule, UserRolesModule, RolePermissionsModule, EmployeesModule, ServicesModule, EmployeeServicesModule, SchedulesModule, ReservationsModule, PaymentsModule, CancellationsModule, AuditLogsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
