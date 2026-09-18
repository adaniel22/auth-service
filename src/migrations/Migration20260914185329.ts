import { Migration } from '@mikro-orm/migrations';

export class Migration20260914185329 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "user" add column "role" text check ("role" in ('admin', 'user')) not null default 'user';`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "user" drop column "role";`);
  }

}
