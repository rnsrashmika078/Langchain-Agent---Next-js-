import React, { ReactNode } from "react";
import NavBar from "../component/navbar";

const layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="w-full h-full overflow-x-hidden">
            <NavBar />
            {children}
        </div>
    );
};

export default layout;
