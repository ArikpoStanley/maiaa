import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class AccessibiltyAndCertification {
  @PrimaryGeneratedColumn()
  id?: string;

  @Column()
  name: string;

  //todo add type (accessibility or certification)
}
