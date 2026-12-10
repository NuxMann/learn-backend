
import { Injectable, NotFoundException } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'Fahry Achmad',
      email: 'fahry@example.com',
      role: 'admin',
    },
    {
      id: 2,
      name: 'Andi',
      email: 'andi@example.com',
      role: 'user',
    },
  ];

  // Menampilkan semua user
  findAll(): User[] {
    return this.users;
  }

  // Menampilkan user berdasarkan ID
  findOne(id: number): User {
    const user = this.users.find((item) => item.id === id);

    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }

    return user;
  }

  // Menambahkan user
  create(data: Omit<User, 'id'>): User {
    const newUser: User = {
      id: this.users.length
        ? Math.max(...this.users.map((user) => user.id)) + 1
        : 1,
      ...data,
    };

    this.users.push(newUser);

    return newUser;
  }

  // Memperbarui user
  update(id: number, data: Partial<Omit<User, 'id'>>): User {
    const user = this.findOne(id);

    Object.assign(user, data);

    return user;
  }

  // Menghapus user
  remove(id: number): User {
    const user = this.findOne(id);

    this.users = this.users.filter((item) => item.id !== id);

    return user;
  }
}
