Path module in node js... built in module usede to work with files and directoery | folder paths.

with this path module or using this path module ==> you can create, join, normalize, and extract file name, or foldername, extentions name,.or even check path is absolute or not.....

in this path module,
cjs => const path = require("path")
es => import path from "path"

commonly used methods
-=> isAbsolute("C://users/karunkar") => boolean : true | false
basename ==> last portion of a string
-=> basename(path) : string
-=> basename(path, ?suffix) : string
dirname ==> returns the directory name of a path
-=> dirname(path) : string
extname ==> Return the extension of the path, from the last '.' to end of string in the last portion of the path. If there is no '.' in the last portion of the path or the first character of it is '.', then it returns an empty string.
-=> extname(path)
format ==> returns a path string from an object - the opposite of parse().
-=> format(pathObject) : string
parse ==> returns a path object from a string - the oppotiste of format().
-=> parse(path) : parsedPath/
-=> join(...paths) : string

depending on your current directory, it creates a absolute path.
-=> resolve()
