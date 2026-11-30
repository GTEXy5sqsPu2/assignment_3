class Node {
    constructor(registry, data)  {
        this.children = [];
        this.horizontal = true;

        if (data) {
            this.children = data.children;
            this.horizontal = data.horizontal;
        }
    }

    sanitize() {
        return {
            children: this.children,
            horizontal: this.horizontal,
        }
    }

    //Either add index or node
    AddChild(object) {
        if (this.children.length == 2) {
            //right one is now a node.
            let newnode = new Node();
            newnode.AddChild(this.children[1]);
            newnode.AddChild(object);

            this.children[1] = newnode;
        } else {
            this.children.push(object);
        }
    }

    Draw(X, Y, Width, Height, parent, registry) {
        if (this.horizontal) Width /= this.CountShown(registry);
        else Height /= this.CountShown(registry);

        this.element = Common.CloneTemplate("#node-template");
        parent.appendChild(this.element);
        
        let hasvisiblechildren = false;
        for (let index = 0; index < this.children.length; index++) {
            const child = this.children[index];
            let item = registry.getItem(child);

            let wasshown = false;

            if (item.Draw(X, Y, Width, Height, this.element, registry)) wasshown = true;

            if (wasshown) {
                if (this.horizontal) X += Width;
                else Y += Height;
                hasvisiblechildren = true;
            }
        }

        return hasvisiblechildren;
    }

    CountShown(registry) {
        let count = 0;

        this.children.forEach((child) => {
            let item = registry.getItem(child);

            switch (item.constructor) {
                case Panel:
                    if (item.shown) count++;
                    break;
                case Node:
                    if (item.CountShown(registry)) count++;
                    break;
                default:
                    throw "Unknown Type";
            }
        });

        return count;
    }

    RecheckVisibility() {
        let hidden = true;
        for (let index = 0; index < this.children.length; index++) {
            let child = this.children[index];

            if (typeof(child) == 'number') {
                if (Panel.GetPanel(child).element.style.display == "none")
                    continue;
            } else {
                child.RecheckVisibility();

                if (child.element.style.display == "none")
                    continue;
            }

            hidden = false;
            break;
        }

        this.element.style.dislay = hidden ? "block" : "none";
    }

    Clean() {
        for (let index = 0; index < this.children.length; index++) {
            const child = this.children[index];
            
            if (typeof(child) == 'number')
                continue;

            if (child.children.length == 1) {
                this.children[index] = child.children[0];
            } else {
                child.Clean();
            }
        }
    }

    findItem(registry, X, Y, targettype) {
        if (!this.element)
            throw "No Box!";

        for (let index = 0; index < this.children.length; index++) {
            const id = this.children[index];
            const child = registry.getItem(id);
    
            let found = child.findItem(registry, X, Y, targettype);
            if (typeof found === 'string') return found;
            if (found) return id;
        }

        let rect = this.element.getBoundingClientRect();
        if (targettype == 'node' && Common.inBounds(X, Y, rect.left, rect.top, rect.right, rect.bottom)) {
            return registry.getMe('node', this);
        }
    }

    move(registry, a_panel_id, b_panel_id, axis) {
        let count = 0;
        this.children.forEach(child_id => {
            if (child_id == a_panel_id) {
                this.children.splice(count, 1);
            }

            if (child_id == b_panel_id) {
                //Migrate into another node.
                let children = [a_panel_id, b_panel_id];
                if (axis == 'left' || axis == 'top')
                    children = children.reverse();

                let new_node_id = registry.addItem(new Node(registry, {children: children, horizontal: !(axis == 'top' || axis == 'bottom')}));
                
                this.children[count] = new_node_id;
                let myid = registry.getMe('node', this);
                registry.setItem(myid, this);
            }
            count++;
        })    
    }
}