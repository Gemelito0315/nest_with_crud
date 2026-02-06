import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { User } from '../../entities/user.entity';

@Injectable()
export class UsersService {
  constructor(private dataSource: DataSource) {}

  async findAll(): Promise<User[]> {
    const repo = this.dataSource.getRepository(User);
    return repo.find();
  }

  async create(data: { name: string; lastname: string }): Promise<User> {
    const repo = this.dataSource.getRepository(User);
    const user = repo.create(data);
    return repo.save(user);
  }

  async update(id: number, data: Partial<{ name: string; lastname: string }>): Promise<User> {
    const repo = this.dataSource.getRepository(User);
    await repo.update(id, data);
    return repo.findOneByOrFail({ id });
  }

  async delete(id: number): Promise<void> {
    const repo = this.dataSource.getRepository(User);
    await repo.delete(id);
  }
}