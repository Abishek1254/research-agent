import { graph } from "./src/graph";
import readline from "node:readline/promises";

async function main(){
    const rl= readline.createInterface({
        input:process.stdin,
        output:process.stdout
    });

    const app= graph.compile();

    while(true) {
        const query= await rl.question("YOU : ");
        if(query ==='bye')
        break;

        console.log("\n🤔🤔 THINKING ... ");

        const results=app.invoke({
            messages:[{
                role:'user',
                content:query
            },]
        });

        console.log("===========================================");
        console.log("FINAL ANSWER : ");
        console.log("===========================================");

        const lastMsg= (await results).messages.at(-1)?.content ;
        console.log(JSON.parse(lastMsg as string).answer);
    }

    rl.close();
}

main();