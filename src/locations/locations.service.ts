import { Injectable } from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto.js';
import { UpdateLocationDto } from './dto/update-location.dto.js';


@Injectable()
export class LocationsService {
  constructor(private readonly db: any) {}

  create(createLocationDto: CreateLocationDto) {
    return this.db.location.create({
      data: createLocationDto
    });
  }

  findAll() {
    return this.db.location.findMany();
  }

  findOne(id: number) {
    return this.db.location.findUniqueOrThrow({
      where: { id }
    });
  }

  update(id: number, updateLocationDto: UpdateLocationDto) {
    return this.db.location.update({
      where: { id },
      data: updateLocationDto
    });
  }

  remove(id: number) {
    return this.db.location.delete({
      where: { id }
    });
  }
}
