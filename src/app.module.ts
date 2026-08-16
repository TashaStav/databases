import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1061993',
      database: 'tasks_database',
      autoLoadEntities: true,
      synchronize: false,
    }),
    TasksModule,
  ],
})
export class AppModule {}