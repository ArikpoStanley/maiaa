import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { AccessibiltyAndCertificationType } from './accessibility-and-ceritification.type.enum';

@Entity()
export class AccessibiltyAndCertification {
  @PrimaryGeneratedColumn()
  id?: string;

  @Column()
  name: string;

  @Column()
  type: AccessibiltyAndCertificationType;
}
