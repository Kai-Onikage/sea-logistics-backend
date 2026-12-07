import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitLogistics1796682881942 implements MigrationInterface {
  name = 'InitLogistics1796682881942';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "post" (
                "post_number" SERIAL NOT NULL,
                "post_name" character varying(30) NOT NULL,
                "post_salary" numeric(10, 2) NOT NULL,
                CONSTRAINT "UQ_295514543f7516e6f91f00308c0" UNIQUE ("post_name"),
                CONSTRAINT "CHK_cddc3db6dfc3a0bac0ae9d2464" CHECK (
                    "post_salary" >= 8000
                    AND "post_salary" <= 25000
                ),
                CONSTRAINT "PK_f176d1a6b16350b2f4eb87de9d7" PRIMARY KEY ("post_number")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "cargo_type" (
                "cargo_type_id" SERIAL NOT NULL,
                "cargo_type_name" character varying(60) NOT NULL,
                "cargo_type_description" character varying(255),
                CONSTRAINT "UQ_99d35409e2104a775524c0f8944" UNIQUE ("cargo_type_name"),
                CONSTRAINT "PK_34e1f29a2a0d4cbe36a406aa8a6" PRIMARY KEY ("cargo_type_id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "cargo" (
                "cargo_number" SERIAL NOT NULL,
                "cargo_name" character varying(100) NOT NULL,
                "cargo_type_id" integer NOT NULL,
                "cargo_special_conditions" character varying(255),
                CONSTRAINT "UQ_d4a98f9644a5da7bbd56f034f07" UNIQUE ("cargo_name"),
                CONSTRAINT "PK_6a422a445783cc4f89a39c2a5e6" PRIMARY KEY ("cargo_number")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "order_item" (
                "order_item_number" SERIAL NOT NULL,
                "order_number" integer NOT NULL,
                "cargo_number" integer NOT NULL,
                "voyage_number" integer NOT NULL,
                "item_weight" numeric(12, 2) NOT NULL,
                "item_volume" numeric(12, 2) NOT NULL,
                "item_cost" numeric(12, 2) NOT NULL,
                CONSTRAINT "uq_order_item" UNIQUE ("order_number", "cargo_number", "voyage_number"),
                CONSTRAINT "CHK_177e7da421995ead002481ce41" CHECK ("item_cost" >= 0),
                CONSTRAINT "CHK_9d46b41649305df743aa001e65" CHECK ("item_volume" > 0),
                CONSTRAINT "CHK_e0dfcca0794557250c13e1f8dd" CHECK ("item_weight" > 0),
                CONSTRAINT "PK_3c571c7dd0b0d912d4b6c4fbef4" PRIMARY KEY ("order_item_number")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "port" (
                "port_number" SERIAL NOT NULL,
                "port_name" character varying(60) NOT NULL,
                "port_country" character varying(60) NOT NULL,
                "port_unlocode" character(5) NOT NULL,
                CONSTRAINT "UQ_14c8a1de92a21da31120f89235e" UNIQUE ("port_unlocode"),
                CONSTRAINT "CHK_7b171eb4170bca33fa50dca0a9" CHECK ("port_unlocode" ~ '^[A-Z]{5}$'),
                CONSTRAINT "PK_ea32fcc4c418c5e2fd2b9411594" PRIMARY KEY ("port_number")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "vessel_type" (
                "vessel_type_id" SERIAL NOT NULL,
                "vessel_type_name" character varying(60) NOT NULL,
                CONSTRAINT "UQ_020bcf18a4aa6a0626d3e07bbe5" UNIQUE ("vessel_type_name"),
                CONSTRAINT "PK_f40922cd84b4e317ca1461e996b" PRIMARY KEY ("vessel_type_id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "vessel" (
                "vessel_number" SERIAL NOT NULL,
                "vessel_name" character varying(60) NOT NULL,
                "vessel_imo_number" character(7) NOT NULL,
                "vessel_type_id" integer NOT NULL,
                "vessel_deadweight" integer NOT NULL,
                "vessel_build_year" smallint NOT NULL,
                CONSTRAINT "UQ_53be1fb09b1e9873bd8e682342a" UNIQUE ("vessel_imo_number"),
                CONSTRAINT "CHK_d3659778c47e342d1ef37d1b7f" CHECK (
                    "vessel_build_year" BETWEEN 1970 AND 2030
                ),
                CONSTRAINT "CHK_ef598c987c6220dd34eb57d80d" CHECK ("vessel_deadweight" > 0),
                CONSTRAINT "CHK_62bf1d2018bf7427f1711813a2" CHECK ("vessel_imo_number" ~ '^[0-9]{7}$'),
                CONSTRAINT "PK_d976240bc794726f6c2148dba13" PRIMARY KEY ("vessel_number")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "voyage_status" (
                "voyage_status_id" SERIAL NOT NULL,
                "voyage_status_name" character varying(60) NOT NULL,
                CONSTRAINT "UQ_b444f61746f481096f3a0e08e60" UNIQUE ("voyage_status_name"),
                CONSTRAINT "PK_569e7facd5f2c2bd1826f776987" PRIMARY KEY ("voyage_status_id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "voyage" (
                "voyage_number" SERIAL NOT NULL,
                "vessel_number" integer NOT NULL,
                "departure_port_number" integer NOT NULL,
                "arrival_port_number" integer NOT NULL,
                "voyage_departure_date" date NOT NULL,
                "voyage_arrival_date" date NOT NULL,
                "voyage_status_id" integer NOT NULL,
                "employee_number" integer,
                CONSTRAINT "uq_voyage_vessel_departure" UNIQUE ("vessel_number", "voyage_departure_date"),
                CONSTRAINT "CHK_e2d606c843758847bcafadc1af" CHECK ("voyage_arrival_date" > "voyage_departure_date"),
                CONSTRAINT "CHK_957308bca8716b5e37c895aeb5" CHECK ("departure_port_number" <> "arrival_port_number"),
                CONSTRAINT "PK_92da5f8ac79db9d83901e057ff5" PRIMARY KEY ("voyage_number")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "employee" (
                "employee_number" SERIAL NOT NULL,
                "post_number" integer NOT NULL,
                "employee_first_name" character varying(30) NOT NULL,
                "employee_surname" character varying(30) NOT NULL,
                "employee_patronymic" character varying(30) NOT NULL,
                "employee_hire_date" date NOT NULL,
                "employee_mobile_number" character(10) NOT NULL,
                CONSTRAINT "UQ_79e0b24b6b51c950230f9ea40aa" UNIQUE ("employee_mobile_number"),
                CONSTRAINT "CHK_70e6966601111fac08cc6085ec" CHECK ("employee_hire_date" > DATE '2010-01-01'),
                CONSTRAINT "PK_4d6b8f1dbb3881c01393d7eafdf" PRIMARY KEY ("employee_number")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "order_status" (
                "order_status_id" SERIAL NOT NULL,
                "order_status_name" character varying(60) NOT NULL,
                CONSTRAINT "UQ_aba562e8ab975ae1e88b367e1e1" UNIQUE ("order_status_name"),
                CONSTRAINT "PK_b0cdd850e1381631889d51fc738" PRIMARY KEY ("order_status_id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "cargo_order" (
                "order_number" SERIAL NOT NULL,
                "client_number" integer NOT NULL,
                "order_status_id" integer NOT NULL,
                "employee_number" integer NOT NULL,
                "order_date" date NOT NULL DEFAULT ('now'::text)::date,
                CONSTRAINT "CHK_cc7252474aef0a2dd8c2918a04" CHECK ("order_date" > DATE '2010-01-01'),
                CONSTRAINT "PK_9238d46ace33e7ed05225ce3a8f" PRIMARY KEY ("order_number")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "client" (
                "client_number" SERIAL NOT NULL,
                "client_name" character varying(100) NOT NULL,
                "client_contact_person" character varying(100) NOT NULL,
                "client_phone" character varying(15) NOT NULL,
                "client_email" character varying(255) NOT NULL,
                "client_country" character varying(60) NOT NULL,
                "client_address" character varying(200) NOT NULL,
                CONSTRAINT "UQ_42592c5290cb56763335f1f712e" UNIQUE ("client_email"),
                CONSTRAINT "PK_763d82b4fe82272c08fc7e8f03c" PRIMARY KEY ("client_number")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo"
            ADD CONSTRAINT "FK_6f6a5e81c12b273b61b4224be24" FOREIGN KEY ("cargo_type_id") REFERENCES "cargo_type"("cargo_type_id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "order_item"
            ADD CONSTRAINT "FK_2d02af4e9d759dee6badeb83f13" FOREIGN KEY ("order_number") REFERENCES "cargo_order"("order_number") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "order_item"
            ADD CONSTRAINT "FK_093280b78e12dcdf89bf61ede99" FOREIGN KEY ("cargo_number") REFERENCES "cargo"("cargo_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "order_item"
            ADD CONSTRAINT "FK_74c04c139244fc6f1ebaa48e3e8" FOREIGN KEY ("voyage_number") REFERENCES "voyage"("voyage_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "vessel"
            ADD CONSTRAINT "FK_3a76de617773467a2f38a961a09" FOREIGN KEY ("vessel_type_id") REFERENCES "vessel_type"("vessel_type_id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage"
            ADD CONSTRAINT "FK_43840af64b42aceed5e33ce072f" FOREIGN KEY ("vessel_number") REFERENCES "vessel"("vessel_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage"
            ADD CONSTRAINT "FK_25c4fa224a2b99bf21c36b29327" FOREIGN KEY ("departure_port_number") REFERENCES "port"("port_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage"
            ADD CONSTRAINT "FK_01dd98adfa222c5f80df38e3da3" FOREIGN KEY ("arrival_port_number") REFERENCES "port"("port_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage"
            ADD CONSTRAINT "FK_740702a03cd330379e9aee491ef" FOREIGN KEY ("voyage_status_id") REFERENCES "voyage_status"("voyage_status_id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage"
            ADD CONSTRAINT "FK_f6da82857b52addce88c8342466" FOREIGN KEY ("employee_number") REFERENCES "employee"("employee_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "employee"
            ADD CONSTRAINT "FK_daaa1cff62deb6d6fbc2e661f63" FOREIGN KEY ("post_number") REFERENCES "post"("post_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_order"
            ADD CONSTRAINT "FK_64c9155c252b88ec1dee8f9b4df" FOREIGN KEY ("client_number") REFERENCES "client"("client_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_order"
            ADD CONSTRAINT "FK_9ea0fe8710915205836ca3ba757" FOREIGN KEY ("order_status_id") REFERENCES "order_status"("order_status_id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_order"
            ADD CONSTRAINT "FK_a39c1e9472f1463f3eabcd5c6ba" FOREIGN KEY ("employee_number") REFERENCES "employee"("employee_number") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "cargo_order" DROP CONSTRAINT "FK_a39c1e9472f1463f3eabcd5c6ba"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_order" DROP CONSTRAINT "FK_9ea0fe8710915205836ca3ba757"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_order" DROP CONSTRAINT "FK_64c9155c252b88ec1dee8f9b4df"
        `);
    await queryRunner.query(`
            ALTER TABLE "employee" DROP CONSTRAINT "FK_daaa1cff62deb6d6fbc2e661f63"
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage" DROP CONSTRAINT "FK_f6da82857b52addce88c8342466"
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage" DROP CONSTRAINT "FK_740702a03cd330379e9aee491ef"
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage" DROP CONSTRAINT "FK_01dd98adfa222c5f80df38e3da3"
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage" DROP CONSTRAINT "FK_25c4fa224a2b99bf21c36b29327"
        `);
    await queryRunner.query(`
            ALTER TABLE "voyage" DROP CONSTRAINT "FK_43840af64b42aceed5e33ce072f"
        `);
    await queryRunner.query(`
            ALTER TABLE "vessel" DROP CONSTRAINT "FK_3a76de617773467a2f38a961a09"
        `);
    await queryRunner.query(`
            ALTER TABLE "order_item" DROP CONSTRAINT "FK_74c04c139244fc6f1ebaa48e3e8"
        `);
    await queryRunner.query(`
            ALTER TABLE "order_item" DROP CONSTRAINT "FK_093280b78e12dcdf89bf61ede99"
        `);
    await queryRunner.query(`
            ALTER TABLE "order_item" DROP CONSTRAINT "FK_2d02af4e9d759dee6badeb83f13"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo" DROP CONSTRAINT "FK_6f6a5e81c12b273b61b4224be24"
        `);
    await queryRunner.query(`
            DROP TABLE "client"
        `);
    await queryRunner.query(`
            DROP TABLE "cargo_order"
        `);
    await queryRunner.query(`
            DROP TABLE "order_status"
        `);
    await queryRunner.query(`
            DROP TABLE "employee"
        `);
    await queryRunner.query(`
            DROP TABLE "voyage"
        `);
    await queryRunner.query(`
            DROP TABLE "voyage_status"
        `);
    await queryRunner.query(`
            DROP TABLE "vessel"
        `);
    await queryRunner.query(`
            DROP TABLE "vessel_type"
        `);
    await queryRunner.query(`
            DROP TABLE "port"
        `);
    await queryRunner.query(`
            DROP TABLE "order_item"
        `);
    await queryRunner.query(`
            DROP TABLE "cargo"
        `);
    await queryRunner.query(`
            DROP TABLE "cargo_type"
        `);
    await queryRunner.query(`
            DROP TABLE "post"
        `);
  }
}
