import { MigrationInterface, QueryRunner } from 'typeorm';

export class Initial1753026599721 implements MigrationInterface {
  name = 'Initial1753026599721';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "CATEGORIES" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(50) NOT NULL, "createAt" TIMESTAMP NOT NULL DEFAULT now(), "updateAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_47c74bcf8ffb7df9a1525c23420" UNIQUE ("name"), CONSTRAINT "PK_fdcef262c7ee3ae985f62b3695f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "PRODUCTS" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(50) NOT NULL, "description" text NOT NULL, "price" numeric(10,2) NOT NULL, "stock" integer NOT NULL, "imgUrl" character varying DEFAULT 'https://res.cloudinary.com/dz6jpsfj4/image/upload/v1752237351/sxkwemgbxsaxd81rsbcn.jpg', "createAt" TIMESTAMP NOT NULL DEFAULT now(), "updateAt" TIMESTAMP NOT NULL DEFAULT now(), "category_id" uuid, CONSTRAINT "UQ_d8e9c3ec6832bd3fb0c29c897dd" UNIQUE ("name"), CONSTRAINT "PK_2fe88715843405b725ad16c32fc" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "ORDER_DETAILS" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "price" numeric(10,2) NOT NULL, "order_id" uuid, CONSTRAINT "REL_4e5d2926d24d21156e13fee4af" UNIQUE ("order_id"), CONSTRAINT "PK_5ecf7e577dcdc1ca20e8d68307a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "ORDERS" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "date" TIMESTAMP NOT NULL, "updateAt" TIMESTAMP NOT NULL DEFAULT now(), "user_id" uuid, CONSTRAINT "PK_10fbdf1c66850a0f61afcf552d9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "USERS" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(50) NOT NULL, "email" character varying(50) NOT NULL, "password" character varying(100) NOT NULL, "phone" bigint NOT NULL, "country" character varying(50), "address" text NOT NULL, "city" character varying(50), "isAdmin" boolean DEFAULT false, "createAt" TIMESTAMP NOT NULL DEFAULT now(), "updateAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_a1689164dbbcca860ce6d17b2e1" UNIQUE ("email"), CONSTRAINT "PK_b16c39a00c89083529c6166fa5b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "PRODUCTS_ORDER_DETAILS" ("oRDERDETAILSId" uuid NOT NULL, "pRODUCTSId" uuid NOT NULL, CONSTRAINT "PK_c60133df8314984db66f89f4406" PRIMARY KEY ("oRDERDETAILSId", "pRODUCTSId"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_c8aaa7e4d3805cea1b6e81fe9f" ON "PRODUCTS_ORDER_DETAILS" ("oRDERDETAILSId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_0419ce34a903bb5a6e83722dd3" ON "PRODUCTS_ORDER_DETAILS" ("pRODUCTSId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "PRODUCTS" ADD CONSTRAINT "FK_8a3a1caa7a5ba76f82bce31d4f8" FOREIGN KEY ("category_id") REFERENCES "CATEGORIES"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "ORDER_DETAILS" ADD CONSTRAINT "FK_4e5d2926d24d21156e13fee4af7" FOREIGN KEY ("order_id") REFERENCES "ORDERS"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "ORDERS" ADD CONSTRAINT "FK_8e464fe2342771d27cb4f197d67" FOREIGN KEY ("user_id") REFERENCES "USERS"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "PRODUCTS_ORDER_DETAILS" ADD CONSTRAINT "FK_c8aaa7e4d3805cea1b6e81fe9f9" FOREIGN KEY ("oRDERDETAILSId") REFERENCES "ORDER_DETAILS"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "PRODUCTS_ORDER_DETAILS" ADD CONSTRAINT "FK_0419ce34a903bb5a6e83722dd3e" FOREIGN KEY ("pRODUCTSId") REFERENCES "PRODUCTS"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "PRODUCTS_ORDER_DETAILS" DROP CONSTRAINT "FK_0419ce34a903bb5a6e83722dd3e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "PRODUCTS_ORDER_DETAILS" DROP CONSTRAINT "FK_c8aaa7e4d3805cea1b6e81fe9f9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "ORDERS" DROP CONSTRAINT "FK_8e464fe2342771d27cb4f197d67"`,
    );
    await queryRunner.query(
      `ALTER TABLE "ORDER_DETAILS" DROP CONSTRAINT "FK_4e5d2926d24d21156e13fee4af7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "PRODUCTS" DROP CONSTRAINT "FK_8a3a1caa7a5ba76f82bce31d4f8"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0419ce34a903bb5a6e83722dd3"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c8aaa7e4d3805cea1b6e81fe9f"`,
    );
    await queryRunner.query(`DROP TABLE "PRODUCTS_ORDER_DETAILS"`);
    await queryRunner.query(`DROP TABLE "USERS"`);
    await queryRunner.query(`DROP TABLE "ORDERS"`);
    await queryRunner.query(`DROP TABLE "ORDER_DETAILS"`);
    await queryRunner.query(`DROP TABLE "PRODUCTS"`);
    await queryRunner.query(`DROP TABLE "CATEGORIES"`);
  }
}
