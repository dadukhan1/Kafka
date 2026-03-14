/** @format */

import { kafka } from "./client.js";

const group = process.argv[2];

async function init() {
  const consumer = kafka.consumer({ groupId: group });

  console.log("Connecting consumer ...");
  await consumer.connect();
  console.log("Consumer Connected successfully  ...");

  await consumer.subscribe({ topics: ["rider-updates"], fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
      console.log("\n\n");
      console.log(
        `${group} ---- [${topic}]: PART: ${partition} : ${message.value.toString()}`,
      );
      console.log("\n\n");
    },
  });
}

init();
