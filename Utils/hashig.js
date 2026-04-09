const {hash} = reuire("bcryptjs") 

exports.doHash =(value,satValue) =>{
    const result = hash(value,satValue)
    return
}