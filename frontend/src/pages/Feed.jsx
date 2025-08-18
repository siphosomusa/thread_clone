import Thread from "../components/Thread"
import { useState, useEffect, useRef } from "react"
import { database, storage, DEV_DB_ID, COLLECTIONS_ID_THREADS, BUCKET_ID_IMAGES } from "../appwriteConfig"
import { Query, ID } from "appwrite"

import { Image } from "react-feather"


const Feed = () => {

  const [ threads, setThreads ] = useState([])

  const [ threadBody, setThreadBody ] = useState("")

  const [ threadImage, setThreadImage ] = useState(null)

  const fileRef = useRef(null)

  useEffect(()=>{
    getThreads()
  },[])

  const getThreads = async () => {
    const response = await database.listDocuments(
      DEV_DB_ID, 
      COLLECTIONS_ID_THREADS,
      [
        Query.orderDesc("$createdAt")
      ]
    )
    console.log("response", response)
    setThreads(response.documents)

    

    console.log(response.documents)
  }

  const handleThreadSubmit = async (e) => {
    e.preventDefault()

    const payload = {
      "owner_id": "688b745800148c90e504",
      "body": threadBody,
      "image": threadImage,
    }

    const response = await database.createDocument(
      DEV_DB_ID,
      COLLECTIONS_ID_THREADS,
      ID.unique(),
      payload,
    )

    console.log("Response", response)
    setThreads(prevState => [response, ...prevState])
    setThreadBody("")
    setThreadImage(null)
  }

  const handleClick = async (e) =>{
    fileRef.current.click()
  }

  const handleFileChange = async (e) => {
    const fileObj = e.target.files && e.target.files[0]
    console.log("fileObj",fileObj)

    if(!fileObj){
      return
    }

    const response = storage.createFile(
      BUCKET_ID_IMAGES,
      ID.unique(),
      fileObj
    )

    const imagePreview = storage.getFilePreview([BUCKET_ID_IMAGES, response.$id])
    setThreadImage(imagePreview.href)


  }

  return (
    <div className="conrtainer--main mx-auto max-w-[600px]">

      <div className="p-4">

        <form onSubmit={handleThreadSubmit}>

          <textarea
            className="rounded-lg p-4 w-full bg-[rgba(29,29,29,1)] text-sm"
            required
            name="body"
            placeholder="Type something..."
            value={threadBody}
            onChange={(e) =>{setThreadBody(e.target.value)}}
          >
          </textarea>

          <img src={threadImage} />

          <input 
            style={{display: "none"}}
            type="file" 
            ref={fileRef}
            onChange={handleFileChange}
          />

          <div className="flex justify-between items-center mt-2 py-2 border-y border-b-[rgba(49,49,50,1)]">
            <Image
             size={24} 
             className="cursor-pointer"
             onClick={handleClick}
            />

            <input className="bg-white text-black text-sm font-semibold py-2 px-3 border border-black rounded-lg cursor-pointer" type="submit" value="Post" />
          </div>

        </form>
      </div>

      {threads.map(thread => (
        <Thread key={thread.$id} thread={thread} setThreads={setThreads} />
      ))}
    </div>
  )
}

export default Feed