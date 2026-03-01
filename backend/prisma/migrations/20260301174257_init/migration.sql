-- CreateTable
CREATE TABLE "invoices" (
    "id" TEXT NOT NULL,
    "numero_cliente" TEXT NOT NULL,
    "mes_referencia" TEXT NOT NULL,
    "energia_eletrica_kwh" DOUBLE PRECISION NOT NULL,
    "energia_eletrica_valor" DOUBLE PRECISION NOT NULL,
    "energia_sceee_kwh" DOUBLE PRECISION NOT NULL,
    "energia_sceee_valor" DOUBLE PRECISION NOT NULL,
    "energia_compensada_kwh" DOUBLE PRECISION NOT NULL,
    "energia_compensada_valor" DOUBLE PRECISION NOT NULL,
    "contrib_iluminacao_valor" DOUBLE PRECISION NOT NULL,
    "consumo_energia_eletrica" DOUBLE PRECISION NOT NULL,
    "energia_compensada" DOUBLE PRECISION NOT NULL,
    "valor_total_sem_gd" DOUBLE PRECISION NOT NULL,
    "economia_gd" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "invoices_pkey" PRIMARY KEY ("id")
);
