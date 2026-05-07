export const staggerContainer = {
    hidden : {
        show: {
            transition : {
                staggerChildren: 0.4,
            } ,
        },
    },
    export const fadeIn={
        hidden :{
            y:30,
            opacity:0,
            filter: "blur(8px)",
        },
        show:{
            y:30,
            opacity:1,
            filter:blur(0)
            transition:{
                duration:o.7,
                ease:"easeOut",
            },
        },
    },
}
export const staggerContainer = {
    hidden : {
        show: {
            transition : {
                staggerChildren: 0.4,
            } ,
        },
    },
    export const fadeOut={
        hidden :{
            y:0,
            opacity:30,
            filter: "blur(5px)",
        },
        show:{
            y:0,
            opacity:1,
            filter:blur(0)
            transition:{
                duration:o.7,
                ease:"easeOut",
            },
        },
    },
}