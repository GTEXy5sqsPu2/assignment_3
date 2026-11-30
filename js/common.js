class Common {
    static DestroyChildren(element) {
        while(element.children.length) {
            element.removeChild(element.lastChild);
        }
    }

    static SetOptions(Element, Options) {
        for (const [key, value] of Object.entries(Options)) {
            let paths = key.split('.');
            let direction = Element;
            for (let index = 0; index < paths.length - 1; index++) {
                direction = direction[paths[index]];
            }

            direction[paths[paths.length - 1]] = value;
        }

        return Element;
    }

    static CloneTemplate(Query, Data = {}) {
        const Template = document.querySelector(Query);
        const Clone = Template.content.firstElementChild.cloneNode(true);

        for (const [key, value] of Object.entries(Data)) {
            let Element;
            if (key.length == 0)
                Element = Clone;
            else {
                Element = Clone.querySelector(key);
            }

            Common.SetOptions(Element, value);
        }

        return Clone;
    }

    static ConvertSecondsToString(Number) {
        let seconds = (String(Number % 60)).padStart(2, "0");
        let minutes = Math.floor(Number / 60);
        return minutes + ":" + seconds;
    }

    static SetSizeAndPos(Element, X, Y, Width, Height) {
        Element.style.position = "absolute";
        Element.style.left = X + "px";
        Element.style.top = Y + "px";
        Element.style.width = Width + "px";
        Element.style.height = Height + "px"; 
    }

    static inBounds(X, Y, XStart, YStart, XEnd, YEnd) {
        if (X < XStart || X > XEnd) return false;
        if (Y < YStart || Y > YEnd) return false;
        return true;
    }

    static FindAxis(X, Y, PX, PY) {
        //get vector
        const VX = PX - X;
        const VY = PY - Y;

        if (Math.abs(VX) > Math.abs(VY)) {
            //Horzontal
            if (VX > 0) return "right";
            return "left";
        } else {
            //Vertical
            if (VY > 0) return "bottom";
            return "top";
        }
    }
}