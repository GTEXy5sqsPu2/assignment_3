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

        this.onmove(e);
        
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
}