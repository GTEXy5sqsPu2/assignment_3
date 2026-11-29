class Draggable {
    constructor(name, onmove, ondone) {
        this.name = name;
        this.modal = null;

        this.onmove = onmove;
        this.ondone = ondone;
    }

    StartDrag(e) {
        document.onmouseup = (n) => this.StopDrag(n);
        document.onmousemove = (n) => this.Drag(n);

        this.modal = Common.CloneTemplate(this.name);
        this.modal.id = "drag-modal";
        document.body.appendChild(this.modal);

        this.Drag(e);
    }

    Drag(e) {
        this.modal.style.top = (e.clientY - (this.modal.offsetHeight / 2))+ "px";
        this.modal.style.left = (e.clientX - (this.modal.offsetWidth / 2)) + "px";

        this.onmove(e);
    }

    StopDrag(e) {
        document.onmouseup = null;
        document.onmousemove = null;

        document.body.removeChild(this.modal);

        this.ondone(e);
    }

    static ShowFakeModal(X, Y) {
        //if null or null then clear modal
        if ((!X || !Y) && this.modal) { 
            document.body.removeChild(this.modal);
            this.modal = null;
            return;
        }
        
        let index = app.rootnode.CheckBounds(X, Y);
        if (!index && index === false) {
            if (this.modal) {
                document.body.removeChild(this.modal);
                this.modal = null;
            }
            return;
        }
        
        if (!this.modal) {
            this.modal = Common.CloneTemplate("#modal-template");
            document.body.appendChild(this.modal);
        }
        
        let rect = Panel.GetPanel(index).element.getBoundingClientRect();
        const axis = App.FindAxis(X, Y, rect.left + (rect.width / 2), rect.top + (rect.height / 2));
        
        switch (axis) {
            case 'top':
                this.modal.style.width = rect.width + "px";
                this.modal.style.height = rect.height / 2 + "px";
                this.modal.style.left = rect.left + "px";
                this.modal.style.top = rect.top + "px";
                break;
                case 'bottom':
                    this.modal.style.width = rect.width + "px";
                    this.modal.style.height = rect.height / 2 + "px";
                    this.modal.style.left = rect.left + "px";
                    this.modal.style.top = rect.top + (rect.height / 2) + "px";
                    break;
                    case 'left':
                        this.modal.style.width = rect.width / 2 + "px";
                        this.modal.style.height = rect.height + "px";
                        this.modal.style.left = rect.left + "px";
                        this.modal.style.top = rect.top + "px";
                        break;
                        case 'right':
                            this.modal.style.width = rect.width / 2 + "px";
                            this.modal.style.height = rect.height + "px";
                            this.modal.style.left = rect.left + (rect.width / 2) + "px";
                            this.modal.style.top = rect.top + "px";
                break;
            }
        }

        static SetModal(X, Y, Origin) {
            //we gotta think about 2 things.
            //1. first the transfer
            //2. then the cleanup (nodes can only exist while 2 children, except root node tho.)
        //3. Redraw
        let index = app.rootnode.CheckBounds(X, Y);
        if (!index && index != 0)
            return;
        

        //1. Transfer
        
        app.rootnode.SetModal(X, Y, Origin, index);
        
        //2. Clean
        
        app.rootnode.Clean();
        
        //3. Draw
        
        app.Draw();
        
    }
    
    static FindAxis(X, Y, PX, PY) {
        //get vector
        const VX = PX - X;
        const VY = PY - Y;
        
        if (Math.abs(VX) > Math.abs(VY)) {
            //Horzontal
            if (VX < 0) return "right";
            return "left";
        } else {
            //Vertical
            if (VY < 0) return "bottom";
            return "top";
        }
    }
}