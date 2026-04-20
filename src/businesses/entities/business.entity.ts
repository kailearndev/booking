import { Appointment } from '@/appointments/entities/appointment.entity';
import { Service } from '@/services/entities/service.entity';
import { Staff } from '@/staff/entities/staff.entity';
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity('businesses')
export class Business {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 30, default: 'business@123', nullable: true })
    password: string;

    @Column({ type: 'varchar', length: 150 })
    name: string;

    @Column({ type: 'varchar', length: 30 })
    phone?: string;

    @Column({ type: 'varchar', length: 150 })
    email: string;

    @Column({ type: 'varchar', length: 50, default: 'Asia/Ho_Chi_Minh' })
    timezone: string;

    @Column({ type: 'text' })
    address?: string;

    @CreateDateColumn({ type: 'timestamptz' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updatedAt: Date;

    @DeleteDateColumn({ name: 'deleted_at', select: false }) // select: false để mặc định không lấy ra
    deletedAt: Date;

    @OneToMany(() => Staff, (staff) => staff.business)
    staff: Staff[];

    @OneToMany(() => Service, (service) => service.business)
    services: Service[];
    @OneToMany(() => Appointment, (appointment) => appointment.business)
    appointments: Appointment[];
}
