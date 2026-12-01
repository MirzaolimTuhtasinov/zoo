import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  getHello(): string {
    return 'Hello I am Dog!';
  }

  introduce(): string {
    return 'i am REX!';
  }

  modifyDetail(): string {
    return "Successfully modified";
  }
}
