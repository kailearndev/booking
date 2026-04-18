erDiagram
    BUSINESSES ||--o{ STAFF : has
    BUSINESSES ||--o{ SERVICES : offers
    BUSINESSES ||--o{ CUSTOMERS : owns
    BUSINESSES ||--o{ APPOINTMENTS : manages

    CUSTOMERS ||--o{ APPOINTMENTS : books
    STAFF ||--o{ APPOINTMENTS : handles

    APPOINTMENTS ||--o{ APPOINTMENT_SERVICES : includes
    SERVICES ||--o{ APPOINTMENT_SERVICES : booked_in

    APPOINTMENTS ||--o{ REMINDERS : triggers

    BUSINESSES {
        uuid id PK
        varchar name
        varchar phone
        varchar timezone
        text address
        timestamptz created_at
    }

    STAFF {
        uuid id PK
        uuid business_id FK
        varchar name
        varchar phone
        boolean is_active
        timestamptz created_at
    }

    SERVICES {
        uuid id PK
        uuid business_id FK
        varchar name
        int duration_minutes
        numeric price
        boolean is_active
        timestamptz created_at
    }

    CUSTOMERS {
        uuid id PK
        uuid business_id FK
        varchar full_name
        varchar phone
        varchar email
        timestamptz created_at
    }

    APPOINTMENTS {
        uuid id PK
        uuid business_id FK
        uuid customer_id FK
        uuid staff_id FK
        appointment_status status
        appointment_source source
        timestamptz start_at
        timestamptz end_at
        text note
        numeric total_price
        timestamptz created_at
        timestamptz updated_at
    }

    APPOINTMENT_SERVICES {
        uuid id PK
        uuid appointment_id FK
        uuid service_id FK
        varchar service_name_snapshot
        int duration_minutes
        numeric price
        timestamptz created_at
    }

    REMINDERS {
        uuid id PK
        uuid appointment_id FK
        reminder_channel channel
        timestamptz send_at
        timestamptz sent_at
        reminder_status status
        text message
        timestamptz created_at
    }