# Algorithm and Structural Foundations Assignment
## Summary
This is my submission for the Unit 5 assignment. The assignment that I chose to present is from Lesson 8: Determining Degrees of Separation.
<br>
<br>
We were tasked with making a Social Networking app, where we can determine how many people/relationships (degrees of separation) it took to connect person A and person B. There were also other functions to add to the project as well including adding a person, adding a relationship between two people, and updating information for a given person.
<br>
<br>
Some of the struggles that we went through was initializing the graph and setting up the connections between people in the social network. We knew we had to create a graph, since there were a lot of different nodes with multiple connections between other nodes. It wasn't as straightforward as a tree. We were able to recall how to set up a graph from our Dijkstra assignment, so we borrowed a lot of the framework from that lesson. 
<br>
<br>
As for the connections, it ended up being a lot easier than we thought. Since we were looking at the Dijkstra assignment for help, we thought that there had to be some kind of 'value' or 'distance' between nodes. We realized that since graphs are so versatile, we can just simply just connect two nodes together by using:
```
addConnection(nodeA, nodeB) {
        // Add the edge in both directions for an undirected graph
        this.edges[nodeA.id].push(nodeB);
        this.edges[nodeB.id].push(nodeA);
    }
```
We just removed an unnecessary argument from the method!
<br>
<br>
Outside of that, the rest of the app was a lot more straightforward to develop, such as adding a person and updating their info:
```
updateDetails(name, info) {
        let person = this.nodes.find(n => n.name === name);

        if (person) {
            person.details = { ...person.details, ...info };
        } else {
            console.log(`${name} not found in the network.`);
        }
    }
```
In the end we were able to complete the assignment given to us with clean and non-cluttery code. 

## How to Run
1. Clone the repository:
```
git clone https://github.com/jasonbatingan1-cmd/Algorithm-and-Structural-Foundations-Assignment
```
2. Run the application:
```
node socialNetwork.js
```