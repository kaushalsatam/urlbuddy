import pool from "../config/db";

export const getAllUrl = async (req: any, res: { json: (arg0: any[]) => void; }) => {
  const result = await pool.query("SELECT * FROM shortened_url");
  res.json(result.rows);
};

export const insertUrl = async (req: any, res: { json: (arg0: any[]) => void; }) => {
    const result = await pool.query("INSERT INTO shortened_url (url, short_url) VALUES ($1, $2)", [req.body.url, req.body.endpoint])
    res.json(result.rows);
}

export const redirect = async (req: any, res: any, endpoint: string) => {
    const result = await pool.query("SELECT url FROM shortened_url WHERE short_url = $1", [endpoint])
    res.redirect(result.rows[0].url)
}