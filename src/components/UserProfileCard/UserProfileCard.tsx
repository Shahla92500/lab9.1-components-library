
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}

export interface UserProfileCardProps {
  user: User;
  showEmail?: boolean;
  showRole?: boolean;
  onEdit?: (userId: string) => void;
  children?: React.ReactNode;
}

function UserProfileCard(props: UserProfileCardProps){
 
  return (
    <div className="grid grid-cols-2 max-w-md mx-auto bg-white rounded-2l pb-2 p-6 text-black text-center">
      <div className="size-22">
        <img src={props.user.avatarUrl} alt="" /> </div>
      <div className="pb-2 " >
          <h2 className="pb-2">Username: {props.user.name} </h2>
          <p className="pb-2">{props.showEmail ? props.user.email : null}</p>
          <p className='pb-3'>{props.showRole ? props.user.role : 'user'}</p>
          {props.onEdit && (
            <button 
              type="button" onClick={() => props.onEdit?.(props.user.id)}
              className="px-6 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              Edit Profile 
            </button>
          )}
      </div>
      {props.children}
    </div>
  )
}

export default UserProfileCard;