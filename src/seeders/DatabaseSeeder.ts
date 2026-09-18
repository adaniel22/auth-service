import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { User } from '../users/entities/user.entity';
import { UserRole } from '../users/entities/user-role.enum';

export class DatabaseSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const count = await em.count(User);
    if (count > 0) {
      return;
    }

    em.create(User, {
      email: 'admin@example.com',
      password: 'titkos12345',
      role: UserRole.ADMIN,
    });

    em.create(User, {
      email: 'teszt@example.com',
      password: 'titkos12345',
      role: UserRole.USER,
    });
  }
}
