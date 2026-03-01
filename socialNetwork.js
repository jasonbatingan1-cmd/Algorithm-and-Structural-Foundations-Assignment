//Social networking exercise, utilizing degrees of separation and graph traversal algorithms to find connections between users (Breadth-first search).

class socialNetwork { //set up a graph to represent the social network.
    constructor() {
        this.nodes = []; // List of nodes (people) in the graph
        this.edges = []; // Adjacency list to represent connections between nodes (people)
    }

    addPerson(node) {      
        this.nodes.push(node);
        this.edges[node.id] = []; //set up edges for relationships for this specific person (node.id)
    }

    degreesOfSeparation(nodeA, nodeB) {
        if (!this.nodes.includes(nodeA) || !this.nodes.includes(nodeB)) {
            return -1; // Return -1 if either node is not in the graph
        }

        let visited = new Set(); //define a set to keep track of visited nodes
        let queue = [{ node: nodeA, degree: 0 }]; // Start BFS with the initial node and degree of separation 0

        while (queue.length > 0) { //set up recursive breadth-first search
            let { node, degree } = queue.shift(); // Dequeue the node and its degree of separation

            if (node === nodeB) {
                return degree; //found the target node, return the degree of separation
            }

            visited.add(node); //if target is not found, mark the current node as visited

            for (let neighbor of this.edges[node.id]) { // Iterate through the neighbors of the current node and repeat
                if (!visited.has(neighbor)) {
                    queue.push({ node: neighbor, degree: degree + 1 });
                }
            }
        }

        return -1; // Return -1 if there is no connection between nodeA and nodeB
    }

    // -----------------------------
    // Update individual details
    // -----------------------------
    updateDetails(name, info) {
        let person = this.nodes.find(n => n.name === name);

        if (person) {
            person.details = { ...person.details, ...info };
        } else {
            console.log(`${name} not found in the network.`);
        }
    }


    addConnection(nodeA, nodeB) {
        // Add the edge in both directions for an undirected graph
        this.edges[nodeA.id].push(nodeB);
        this.edges[nodeB.id].push(nodeA);
    }

    findPersonById(id) { // Helper method to find a person by their ID
        return this.nodes.find(node => node.id === id);
    }
}

class person { // Define a person class to represent each individual in the social network.
    constructor(id, name, info = {}) {
        this.id = id;
        this.name = name;
        this.details = info;
    }
}

//create the social network
let network = new socialNetwork();

//adding people to the social network, each person has a unique ID for verification
let personA = new person(1, "Alice");
let personB = new person(2, "Bob");
let personC = new person(3, "Charlie");
let personD = new person(4, "David");
let personE = new person(5, "Eve");
let personF = new person(6, "Frank");
let personG = new person(7, "Bob");

//add people to the social network
network.addPerson(personA);
network.addPerson(personB);
network.addPerson(personC);
network.addPerson(personD);
network.addPerson(personE);
network.addPerson(personF);
network.addPerson(personG);

//add connections between people in the social network
network.addConnection(personA, personB);
network.addConnection(personB, personC);
network.addConnection(personC, personD);
network.addConnection(personD, personE);
network.addConnection(personE, personF);
network.addConnection(personB, personE);
network.addConnection(personC, personG); // Alice is also connected to Bob (personG)

//randomly test degrees of separation between different nodes in the graph
console.log("Degrees of separation between Alice and Eve:", network.degreesOfSeparation(personA, personE)); // Should return 4
console.log("Degrees of separation between Alice and Frank:", network.degreesOfSeparation(personA, personF)); // Should return 5
console.log("Degrees of separation between Bob and David:", network.degreesOfSeparation(personB, personD)); // Should return 2
console.log("Degrees of separation between Alice and Charlie:", network.degreesOfSeparation(personA, personC)); // Should return 2
console.log("Degrees of separation between Bob and Eve:", network.degreesOfSeparation(personB, personE)); // Should return 1
console.log("Degrees of separation between Alice and Bob (personG):", network.degreesOfSeparation(personA, personG)); // Should return 3
console.log("Degrees of separation between Alice and a non-existent person:", network.degreesOfSeparation(personA, new person(999, "NonExistent"))); // Should return -1

//update details for a person in the graph
network.updateDetails("Alice", { age: 30, location: "New York" });
console.log("Updated details for Alice:", network.findPersonById(personA.id).details); // Should show the updated details for Alice