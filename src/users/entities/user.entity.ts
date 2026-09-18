import {
  BeforeCreate,
  Entity,
  Enum,
  Opt,
  PrimaryKey,
  Property,
  Unique,
} from '@mikro-orm/core';
import { v4 } from 'uuid';
import * as bcrypt from 'bcrypt';
import { UserRole } from './user-role.enum';

@Entity()
export class User {
  @PrimaryKey() id: string = v4();

  @Property() @Unique() email!: string;

  @Property({ hidden: true }) password!: string;

  @Property({ onCreate: () => new Date() }) createdAt: Date & Opt = new Date();

  @Property({ hidden: true, nullable: true })
  refreshTokenHash?: string;

  @Enum(() => UserRole)
  role: UserRole & Opt = UserRole.USER;

  @BeforeCreate()
  async hashPassword(): Promise<void> {
    this.password = await bcrypt.hash(this.password, 12);
  }
}
