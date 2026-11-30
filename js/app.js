

class App {
    constructor() {
        //-1 Variable
        this.booted = false;

        //0 Construct
        this.registry = new Registry(() => {
            if (this.booted) {
                this.registry.save();
                this.Draw();
            }
        });

        //1. Load
        this.registry.load();

        //2. Setup Events
        //TODO!
        //window.addEventListener('resize', ) 


        //this.rootnode = new Node(layoutjson);
        //this.modal = null;

        this.booted = true;
        this.Draw();

        window.addEventListener('resize', (e) => this.Draw());
        document.querySelector("#search").addEventListener('input', (e) => {
            this.registry.search = e.target.value;
            this.Draw();
        });
    }

    //On draw everything is cleaned & redrawn. Data stays the same but ui completely redraws. Yes a region based reload would be faster but for this simple app this is enough.
    Draw() {
        const rootnode = document.querySelector("#root-node");
        const sidenavlist = document.querySelector("#sidenav-list");

        Common.DestroyChildren(rootnode);
        Common.DestroyChildren(sidenavlist);

        //Change to X/Y BSP splitting.
        //Tired of css overflow. So i am deciding.
        const rect = document.querySelector("#root-node").getBoundingClientRect();
        let Width = rootnode.offsetWidth;
        let Height = rootnode.offsetHeight;
        let X = rect.left;
        let Y = rect.top;

        let node = this.registry.getItem("node:1"); //always the first one
        node.Draw(X, Y, Width, Height, rootnode, this.registry);
    }
}