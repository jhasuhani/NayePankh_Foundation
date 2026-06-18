import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

let pool: Pool;

if (!connectionString) {
  console.warn("Please add your DATABASE_URL to .env");
}

if (process.env.NODE_ENV === "development") {
 
  let globalWithPg = global as typeof globalThis & {
    _pgPool?: Pool;
  };

  if (!globalWithPg._pgPool) {
    globalWithPg._pgPool = new Pool({
      connectionString,
    });
  }
  pool = globalWithPg._pgPool;
} else {

  pool = new Pool({
    connectionString,
  });
}

export type Volunteer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  age: number | null;
  skills: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

export type VolunteerInput = Omit<
  Volunteer,
  "id" | "status" | "created_at"
>;

export async function getAllVolunteers(): Promise<Volunteer[]> {
  const result = await pool.query("SELECT * FROM volunteers ORDER BY created_at DESC");
  return result.rows;
}

export async function createVolunteer(data: VolunteerInput): Promise<Volunteer> {
  const query = `
    INSERT INTO volunteers (name, email, phone, city, age, skills, message)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `;
  const values = [
    data.name,
    data.email,
    data.phone,
    data.city,
    data.age ?? null,
    data.skills ?? null,
    data.message ?? null,
  ];
  
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function updateVolunteerStatus(
  id: string,
  status: string
): Promise<Volunteer | null> {
  const query = `
    UPDATE volunteers 
    SET status = $1 
    WHERE id = $2 
    RETURNING *
  `;
  
  try {
    const result = await pool.query(query, [status, id]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  } catch (error) {
    console.error("Error updating volunteer status:", error);
    return null;
  }
}

export async function getVolunteerStats() {
  const query = `
    SELECT 
      COUNT(*)::int as total, 
      COUNT(*) FILTER (WHERE status = 'pending')::int as pending, 
      COUNT(*) FILTER (WHERE status = 'approved')::int as approved 
    FROM volunteers
  `;
  
  const result = await pool.query(query);
  return result.rows[0] || { total: 0, pending: 0, approved: 0 };
}
