// Optional, explicitly approved public assets only. Paths relative to public/.
type RoomPack={
 photos?: {src:string;alt:string}[];
 sleeves?: Record<string,string>;
 packs?: {title:string;href:string}[];
};
export const rooms:Record<string,RoomPack>={
 studio:{photos:[]},
 skylen:{sleeves:{presentation:"/media/skylen/presentation.webp"}},
 wolfibeat:{packs:[]},
 thierry:{},
 nebule:{}
};
