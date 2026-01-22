import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Blog from '../models/Blog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedDatabase = async () => {
    try {
        const count = await Blog.countDocuments();
        if (count === 0) {
            console.log("Database empty. Seeding from db.json...");
            // Go up from backend/utils/ to root/db.json
            const dbPath = path.join(__dirname, '../../db.json');
            
            if (fs.existsSync(dbPath)) {
                const data = fs.readFileSync(dbPath, 'utf8');
                const json = JSON.parse(data);
                
                if (json.blogs && Array.isArray(json.blogs)) {
                    // Remove id field to let Mongo generate _id
                    const blogsToInsert = json.blogs.map(({ id, ...rest }) => rest);
                    await Blog.insertMany(blogsToInsert);
                    console.log("Seeding complete!");
                }
            } else {
                console.warn("db.json not found for seeding at:", dbPath);
            }
        }
    } catch (error) {
        console.error("Seeding error:", error);
    }
};

export default seedDatabase;
