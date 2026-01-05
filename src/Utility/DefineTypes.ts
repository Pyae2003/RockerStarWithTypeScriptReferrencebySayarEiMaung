import type React from "react"

export  type item = {
    id : number,
    content : string , 
    name : string
}

export type ForBoolean = boolean;
export type themeColor = "dark" | "light";

export type AppContent = {
    showForm : ForBoolean,
    setShowForm : React.Dispatch<React.SetStateAction<ForBoolean>>,
    mode : themeColor,
    setMode : React.Dispatch<React.SetStateAction<themeColor>>,
    auth : ForBoolean,
    setAuth : React.Dispatch<React.SetStateAction<ForBoolean>>,
    showDrawer :ForBoolean,
    setShowDrawer : React.Dispatch<React.SetStateAction<ForBoolean>>
    globalMsg : string | null,
    setGlobalMsg : React.Dispatch<React.SetStateAction<string | null>>

}
export type title = {
    title : string | boolean | null
}
type remove = ( id : number) => void

export interface ItemProps {
    item: item;
    remove : remove,
    primary? : boolean
}

export type ListProps = {
    children : React.ReactNode;
};
  
type createFn = (content : string , name : string) => void

export type propsType = {
    add : createFn
}