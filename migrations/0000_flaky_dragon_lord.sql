CREATE TABLE "transactions" (
	"id" uuid DEFAULT gen_random_uuid(),
	"name" varchar(255) NOT NULL
);
