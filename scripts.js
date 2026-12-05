import { Ne3Make } from "@nethreed/make"

Ne3Make.commands({
    // add project-specific commands here (`usage` is built in automatically)
    "example": {
        info: "hello, world",
        run( ) {
            Ne3Make.exec( "node", ["-e", "console.log( 'hello, world' )"] );
        }
    },
});
