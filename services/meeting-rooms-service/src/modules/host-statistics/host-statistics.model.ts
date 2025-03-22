import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class HostStatistics {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column()
  hostId: string;

  @Column('json')
  averageResponseTime: {
    amount: number;
    unit: string;
  };
}
