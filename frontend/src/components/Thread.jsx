import logo from "../images/logo.jpg"
import { MoreHorizontal, Heart, Repeat, MessageCircle, Send, Trash2 } from "react-feather"
import { useEffect, useState } from "react"
import { functions, database, FUNCTION_ID, DEV_DB_ID, COLLECTIONS_ID_THREADS } from "../appwriteConfig"
// FUNCTION_ID = "6891a29c0038d0336771",
import TimeAgo from 'javascript-time-ago'
import en from 'javascript-time-ago/locale/en'
import ReactTimeAgo from 'react-time-ago'



TimeAgo.addDefaultLocale(en)

const Thread = ({thread, setThreads}) => {

  const [ loading, setLoading ] = useState(true)
  const [ owner, setOwner ] = useState(null)
  const [threadInstance, setThreadInstance] = useState(thread)

  const currentUserID = "688b745800148c90e504"


  useEffect(() => {
    //Get owner info
    getUserInfo()
  },[])

  
  const getUserInfo = async () => {
    const payload = {
      "owner_id": currentUserID,
    }

    const response = await functions.createExecution(
      FUNCTION_ID,
      JSON.stringify(payload),
    )

    const userData = JSON.parse(response.response)
    // const userData = await database.getDocument(DEV_DB_ID, thread.owner_id)
 
    console.log("GET USER RESPONSE",userData)
    setOwner(userData)
    setLoading(false)
  }

  const handleDelete = async () => {
    database.deleteDocument(
      DEV_DB_ID,
      COLLECTIONS_ID_THREADS,
      thread.$id,
    )
    console.log("Thread was deleted")
    setThreads(prevState => prevState.filter(item => item.$id !== thread.$id))
  }

  const toggleLike = async () => {
    console.log("Liked thread")

    const users_who_liked = thread.users_who_liked

    if(users_who_liked.includes(currentUserID)){
      const index = users_who_liked.indexOf(currentUserID)
      users_who_liked.splice(index,1)
    } else {
      users_who_liked.push(currentUserID)
    }

    const payload = {
      "users_who_liked":users_who_liked,
      "likes": users_who_liked.length
    }

    const response = await database.updateDocument(
      DEV_DB_ID,
      COLLECTIONS_ID_THREADS,
      thread.$id,
      payload,
    )
    setThreadInstance(response)
  }
  
  if (loading) return


  return (
    <div className="flex gap-4 py-2">
      <div className="px-2">
        <img 
          // src={owner.profile_pic} 
          src={owner.profile_pic} 
          className="w-10 mt-2 rounded-full py-2 object-cover" 
        />
      </div>

      <div className="pb-2 border-b border-gray-200 w-full">

        {/* Thread header */}
        <div className="flex justify-between py-2 ">
          <strong>
            {owner.name}
          </strong>

          <div className="flex gap-2 items-center cursor-pointer">
            <p classN ame="text-[rgba(105,105,105,0.5)]">{<ReactTimeAgo date={new Date(thread.createdAt).getTime()} locale="en-US"/>}</p>
            <Trash2 
              onClick={handleDelete} 
              color={"rgba(29,29,29,1)"} 
              size={14} 
            />
          </div>
          
        </div>

        {/* Thread body */}
        <div className="py-2" style={{whiteSpace: "pre-wrap"}}>           
            {thread.body}
            
            {thread.image && (
              <img src={thread.image} className="object-cover border border-[rgba(29,29,29,1)] rounded-md"/>
            )}
        </div>

        {/* Thead icons */}
         <div className="flex gap-2 py-2">
          <Heart 
            className="cursor-pointer" 
            onClick={toggleLike} 
            size={22} 
            color={threadInstance.users_who_liked.includes(currentUserID) ? "#ff0000" : "#fff" } 
          />
          <MessageCircle size={22}/>
          <Send size={22}/>
          <Repeat size={22}/>
        </div>
        
        {/* Thread likes and comments */}
        <div className="text-[rgba(105, 105, 105, 0.5)] flex gap-2 py-2">
          <p>{threadInstance.likes} Likes</p>
          <p>.</p>
          <p>2 Comments</p>
        </div>
      </div>

    </div>
  )
}

export default Thread