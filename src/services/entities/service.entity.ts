import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Business } from '../../businesses/entities/business.entity';
// Sử dụng alias path @ nếu bạn đã cấu hình, hoặc dùng relative path cho đồng nhất
import { Appointment } from '../../appointments/entities/appointment.entity';

@Entity('services')
export class Service {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    businessId: string;

    @Column({ type: 'varchar', length: 120 })
    name: string;

    @Column({ type: 'int' })
    durationMinutes: number;

    @Column({
        type: 'decimal',
        precision: 12,
        scale: 2,
        // Giúp tự động convert String (DB) <-> Number (Code)
        transformer: {
            to: (value: number) => value,
            from: (value: string) => parseFloat(value),
        },
    })
    price: number;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
    updatedAt: Date;

    @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', select: false })
    deletedAt: Date;

    // Quan hệ ManyToOne nên chỉ định rõ ngược lại nếu BusinessEntity đã có services
    @ManyToOne(() => Business, (business) => business.services, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'businessId' })
    business: Business;

    @OneToMany(() => Appointment, (appointment) => appointment.service)
    appointments: Appointment[];
}