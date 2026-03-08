import { Pool } from 'pg'

const pool = new Pool({
  connectionString: "postgresql://admin:password@postgres:5432/urlbuddy",
});

export default pool;