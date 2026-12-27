CREATE EXTENSION IF NOT EXISTS vector;
CREATE TABLE IF NOT EXISTS passages (
 id bigserial PRIMARY KEY,
 body text NOT NULL,
 embedding vector(1536) NOT NULL
);
