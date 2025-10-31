import Section from './components/Section';
import Button from './components/Button';
import  AlertBox  from './components/AlertBox/AlertBox';
import UserProfileCard from './components/UserProfileCard/UserProfileCard';
import  ProductDisplay  from './components/ProductDisplay/ProductDisplay';
import { useState } from 'react';


function App() {

  const [showAlert, setShowAlert] = useState(false);
  const [cartItems, setCartItems] = useState<string[]>([]);
 
  const handleAddToCart =(productId: string)  => {
    setCartItems(prev => [...prev, productId]);
    if (showAlert) console.log('handle is called with:', productId)
    setShowAlert(true);
  };
  const user = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Software Engineer',
  avatarUrl: 'https://m.media-amazon.com/images/I/61Mb+zITjoL._AC_UF1000,1000_QL80_.jpg' 
  };

  const product = {
  id: '1p20',
  name: 'Wireless Headphones',
  price: 199.99,
  description: 'High-quality wireless headphones with noise cancellation.',
  imageUrl: 'https://target.scene7.com/is/image/Target/GUEST_d1b8c229-751b-430b-a0fb-521d7777a784?wid=400&hei=400&qlt=80',
  inStock: true
};
  return (

    <main className="bg-stone-900 text-white min-h-screen w-screen m-5 text-center">
     <h2 className="text-4xl pb-5"> Component Library</h2>

      <Section title="Button Section:">
        <div className='grid grid-cols-5 text-center pt-6 pb-6'>
          <Button text='click Me!'/>
          <Button text='submit' type='submit' onClick={()=>console.log('Submit')}/>
          <Button text='Reset' type='reset' disabled={true} onClick={()=>console.log('Reset')}/>

        </div>
      </Section> 

      <Section title='AlertBoxes area:'>
        <AlertBox type="success" 
          message="Your profile has been updated successfully!"
          onClose={() => alert('Alert closed')}        >
          <p className="text-sm">You can now continue using the application.</p>
        </AlertBox>

        <AlertBox type="error"
          message="Your profile has not been updated!"
          onClose={() => alert('Alert closed')}        >
          <p className="text-sm">You can not continue using the application.</p>
        </AlertBox> 

        <AlertBox type="warning"
          message="Your profile has not been updated partially!"
          onClose={() => alert('Alert closed')}        >
          <p className="text-sm">You can now continue using the application.</p>
        </AlertBox> 

        <AlertBox type="info"
          message="Please add your security login check!"
          onClose={() => alert('Alert closed')}        >
          <p className="text-sm">You can now continue using the application.</p>
        </AlertBox> 

        <div className='pt-2 pb-2'>
          <Section title="Mixed content (list):">
            <ul className='pt-3'>
              <li>Item A</li>
              <li>Item B</li>
            </ul>
          </Section>
        </div> 
        <UserProfileCard
          user={user}
          showEmail={true}
          showRole={true}
          onEdit={(userId) => alert(`Editing user ${userId}`)}    >
          <div className="text-sm text-red-500">
            Last login: 2 hours ago
          </div>
        </UserProfileCard>

        <ProductDisplay
          product={product}
          showDescription={true}
          showStockStatus={true}
           onAddToCart={handleAddToCart}
        >
          <div className="text-sm text-white">
            Free shipping available
          </div>
        </ProductDisplay>
      </Section>
 </main>

  )
}

export default App;

