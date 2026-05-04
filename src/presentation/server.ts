import express from "express"
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

interface Options {
    port: number,
    public_path?: string
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class Server {
    private app = express();
    private readonly port: number;
    private readonly publicPath: string;

    constructor(private options: Options) {
        const { port, public_path = "public" } = options
        this.port = port
        this.publicPath = public_path
    }

    async start() {

        //Public folder
        this.app.use(express.static(this.publicPath))

        this.app.get(/.*/, (req, res) => {
            const indexPath = path.join(__dirname + `../../../${this.publicPath}/index.html`)
            res.sendFile(indexPath)
        })
        //Middleware

        this.app.listen(3000, () => {
            console.log(`Server running on port ${3000} `)
        })
    }
}