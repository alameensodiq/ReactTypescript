import './App.css';
import { Private } from './components/auth/Private';
import { Profile } from './components/auth/Profile';
import Button from './components/Button';
import Container from './components/Container';
import { Box } from './components/context/Box';
import { ThemeContextProvider } from './components/context/ThemeContext';
import { User } from './components/context/User';
import { UserContextProvider } from './components/context/UserContext';
import { List } from './components/generics/List';
import { Greet } from './components/Greet';
import { Heading } from './components/Heading';
import { CustomButton } from './components/html/Button';
import { Input } from './components/Input';
import { Oscar } from './components/Oscar';
import { Person } from './components/Person';
import { PersonList } from './components/personList';
import { Text } from './components/Polymorphic/Text';
import { RandomNumber } from './components/restrictions/RandomNumber';
import { Status } from './components/Status';
import { Toast } from './components/templateliterals/Toast';

function App() {

  const personName = {
    first: 'Bruce',
    last:'Wayne'
  }

  const nameList = [
    {
      first:'Bruce',
      last:'Wayne'
    },
    {
      first:'Clark',
      last:'Kent'

    },
    {
      first:'princess',
      last:'Diana'

    }
  ]
  return (
    <div className="App">
        <Greet name='Vishwas'  isLoggedIn={false} />
        {/* <Person name={personName}/>
        <PersonList names={nameList}/> */}
        <Status status='loading' />
        <Heading>Placeholder text</Heading>
        <Oscar>
            <Heading>Oscar goes to Leonardo Dicaprio!</Heading>
        </Oscar>
        <Button handleClick={(event, id) =>{
          console.log('Button clicked', event, id);
        }}/> 
        <Input value='' handleChange={(event) => {
          console.log(event);
        }}/>
        <Container styles={{border:'1px solid black', padding:'1rem'}}/>
        <ThemeContextProvider>
          <Box/>
        </ThemeContextProvider>
        <UserContextProvider>
          <User/>
        </UserContextProvider>
        <Private isLoggedIn={true} component={Profile}/>
        {/* <List 
        items={['Batman', 'Superman', 'Wonder Woman']}
        onClick={(item) => console.log(item)} />
        <List 
        items={[1, 2, 3]}
        onClick={(item) => console.log(item)} /> */}
        <List 
        items={[
          {
            id: 1,
            first:'Bruce',
            last:'Wayne'
          },
          {
            id: 2,
            first:'clark',
            last:'Kent'
          },
          {
            id: 3,
            first: 'Princess',
            last:'Diana'
          }
        ]}
        onClick={(item) => console.log(item)} />
        <RandomNumber value={10} isPositive />
        <Toast position='left-center'/>
        <CustomButton variant='primary' onClick={() => console.log('Clicked')}>
          Primary Button
        </CustomButton>
        <Text as='h1' size='lg'>Heading</Text>
        <Text as='p'size='md'>Paragraph</Text>
        <Text as='label' htmlFor='someId' size='sm' color='secondary'>label</Text>
    </div>
  );
}

export default App;
