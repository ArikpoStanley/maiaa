import { BaseEntity, Column } from 'typeorm';

type GConstructor<T> = new (...args: any[]) => T;

export function AuthorshipMixin<TBase extends GConstructor<BaseEntity>>(
  Base: TBase,
) {
  class ModelWithAuthorshipMixin extends Base {
    @Column()
    createdBy: string;

    @Column()
    createdAt: Date;

    @Column({ nullable: true })
    updatedBy?: string;

    @Column({ nullable: true })
    updatedAt?: Date;

    @Column('jsonb')
    allowedToRead: string[];

    @Column('jsonb')
    allowedToEdit: string[];
  }
  return ModelWithAuthorshipMixin;
}
