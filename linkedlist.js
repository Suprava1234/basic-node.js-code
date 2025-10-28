//class Node
//{
 constructor(data)
 {
    this.data=data;
    this.next=null;
 }
}
const node1 = node(10);
const node2 =node(20);
const node3 =node(30);
node1.next =node2;
node2.next =node3;
console.log(node1.data);
console.log(node1.next.data);
class Linkedlist{
    consturctor(){
        this.head=null;
        this.size=0;
    }
    isEmpty(){ return this.head;}
    getSize(return this.size;)
}
append(data){
    const node = new Node(data);;
    if(this.isEmpty()){
        this.head =node;
    }else{
        let curr = this.head;
        while(curr.next) curr =curr.next;
        curr.next = node;
    }
    this.size++;
}
p