import TabNavigation    from './components/TabNavigation';
import Header           from './components/Header';
import useChromeAndroidDetector from '@/lib/useChromeAndroidDetector';
import useRouteState    from './appcontext/route';
import TabListening     from './components/TabListening';
import TabHome          from './components/TabHome';
import TabChat              from './components/TabChat';
import TabSpeech            from './components/TabSpeech';
import useConversationState from './appcontext/conversation';
import TabMimic from './components/TabMimic';

import Mimic    from './components/ConverstationProcess/Mimic';
import Chat     from './components/ConverstationProcess/Chat';
import ActiveListening from './components/ConverstationProcess/ActiveListening';
import FreeSpeech   from './components/ConverstationProcess/FreeSpeech';
import TabMockCall  from './components/TabMockCall';
import MockCall     from './components/ConverstationProcess/MockCall';
import TabLearning  from './components/TabLearning';
import Learning from './components/ConverstationProcess/Learning';
import useExtraFeature from './appcontext/extrafeatures';
import ChatAI     from './components/ExtraFeatures/ChatAI';
import Meditation from './components/ExtraFeatures/Meditation';
import MyNotes    from './components/ExtraFeatures/MyNotes';
import VersatTips from './components/ExtraFeatures/VersatTips';

export default function MainApplication() {
    const isChromeAndroid  = useChromeAndroidDetector();
    const route            = useRouteState.use.route();
    const isOnConversation = useConversationState.use.isOnConversation();
    const convoState       = useConversationState.use.convoState();
    const whaFeatureToShow = useExtraFeature.use.whaFeatureToShow();

    function WhichConversationFunction() {
        switch(whaFeatureToShow) {
            case 'chatai':
                return <ChatAI />

            case 'meditation':
                return <Meditation />

            case 'notes':
                return <MyNotes />

            case 'versattips':
                return <VersatTips />
        }
        
        switch(convoState) {
            case 'recording':
                return <Mimic />

            case 'chat':
                return <Chat />
            
            case 'listening':
                return <ActiveListening />

            case 'speech':
                return <FreeSpeech />
            
            case 'mockcall':
                return <MockCall />
                
            case 'learning':
                return <Learning />
                
            default:
                return <div>????</div>
        }
    }

    return (
        <main id="app_main" style={ isChromeAndroid ? { height: 'calc(99vh - 32px)' }: {  height: '100vh'} }>
            <Header />
            <TabNavigation />

            { !isOnConversation && whaFeatureToShow == 'none' ?
                <div className='max-w-xl mx-auto w-full'>
                    <div id="TabContent" style={{ display: route == '/home' ? 'block' : 'none'}}>
                        <TabHome />
                    </div>

                    <div id="TabContent" style={{ display: route == '/learning' ? 'block' : 'none'}}>
                        <TabLearning />
                    </div>

                    <div id="TabContent" style={{ display: route == '/recording' ? 'block' : 'none'}}>
                        <TabMimic />
                    </div>

                    <div id="TabContent" style={{ display: route == '/chat' ? 'block' : 'none'}}>
                        <TabChat />
                    </div>

                    <div id="TabContent" style={{ display: route == '/listening' ? 'block' : 'none'}}>
                        <TabListening />
                    </div>

                    <div id="TabContent" style={{ display: route == '/speech' ? 'block' : 'none'}}>
                        <TabSpeech />
                    </div>

                    <div id="TabContent" style={{ display: route == '/mockcall' ? 'block' : 'none'}}>
                        <TabMockCall />
                    </div>
                </div>
                :
                <div className='max-w-3xl w-full mx-auto'>
                    {
                        WhichConversationFunction()
                    }
                </div>
            }
        </main>
    );
}
