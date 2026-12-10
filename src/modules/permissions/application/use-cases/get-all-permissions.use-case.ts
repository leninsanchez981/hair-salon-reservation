import { Inject, Injectable } from '@nestjs/common';

import type { PermissionRepository } from '../ports/permission.repository.js';
import { PERMISSION_REPOSITORY } from '../../permissions.tokens.js';

@Injectable()
export class GetAllPermissionsUseCase {
  constructor(
    @Inject(PERMISSION_REPOSITORY)
    private readonly permissionRepository: PermissionRepository,
  ) {}

  async execute() {
    return this.permissionRepository.findAll();
  }
}
