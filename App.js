import React from 'react';
import {StyleSheet, Text, View } from 'react-native';

// const Exercise1 = () => {
//     return (
//         <View style={{marginTop: 30}}>
//             <Text style={{fontSize: 24}}>RP Values</Text>
//             <Text style={{color:'green'}}>Excellence</Text>
//             <Text style={{ backgroundColor: 'yellow', color: 'black', fontWeight: 'bold' }}>Customer-centric</Text>
//             <Text style={{fontStyle: 'italic'}}>Integrity</Text>
//             <Text style={{alignItems: 'center'}}>Teamwork</Text>
//             <Text style={{backgroundColor: 'black', color: 'white', fontWeight: 'bold' }}>Enterprising</Text>
//         </View>
//     );
// };
//
// const Exercise2 = () => {
//     return (
//         <View style={{flexDirection: 'column'}}>
//             <View style={styles.greenBox}>
//                 <Text style={[styles.boxText, styles.title]}>Who We Are</Text>
//             </View>
//
//             <View style={styles.greenBox}>
//                 <Text style={styles.boxText}>Our People</Text>
//             </View>
//
//             <View style={styles.greenBox}>
//                 <Text style={styles.boxText}>Our Campus</Text>
//             </View>
//         </View>
//     );
// };
//
// const styles = StyleSheet.create({
//     greenBox: {
//         width: 100,
//         height: 100,
//         marginTop: 30,
//         backgroundColor: 'green',
//         borderColor: 'black',
//         borderWidth: 1,
//     },
//
//     boxText: {
//         textAlign: 'center',
//         color: 'white',
//     },
//
//     title: {
//         fontWeight: 'bold',
//     },
// });
//
//
// const Exercise3A = () => {
//     return (
//         <View style={styles.Parent}>
//             <Text style={[styles.Child, { backgroundColor: 'powderblue' }]}>Child One</Text>
//             <Text style={[styles.Child, { backgroundColor: 'skyblue' }]}>Child Two</Text>
//             <Text style={[styles.Child, { backgroundColor: 'steelblue' }]}>Child Three</Text>
//         </View>
//     );
// }
//
// const styles = StyleSheet.create({
//     Parent: {
//         flexDirection: 'row',
//         backgroundColor: '#F5fcff',
//         borderColor: '#0099AA',
//         borderWidth: 5,
//         marginTop: 30,
//     },
//     Child: {
//         borderWidth: 2,
//         textAlign: 'center',
//         fontSize: 24,
//     },
// });
//
// const Exercise3B = () => {
//     return (
//         <View style={styles.parent}>
//
//             <Text style={[styles.child, {flex: 3, backgroundColor: 'pink'}]}>Child One</Text>
//
//             <Text style={[styles.child, {flex: 3,backgroundColor: 'skyblue'}]}>Child Two</Text>
//
//             <Text style={[styles.child, {flex: 3,backgroundColor: 'coral'}]}>Child Three</Text>
//
//         </View>
//     );
// };
//
// const styles = StyleSheet.create({
//     parent:{
//         flex: 1,
//         flexDirection: 'column'
//     },
//     child: {
//         flex: 3,
//         textAlign: 'center',
//         color: 'white',
//     }
// });
//
// const Exercise3C = () => {
//     return (
//         <View style={styles.parent}>
//
//             <Text style={[styles.child, {flex: 3, maxWidth: 90, backgroundColor: 'pink'}]}>Child One</Text>
//
//             <Text style={[styles.child, {flex: 3,backgroundColor: 'skyblue'}]}>Child Two</Text>
//
//             <Text style={[styles.child, {flex: 3, maxHeight: 120, backgroundColor: 'coral'}]}>Child Three</Text>
//
//         </View>
//     );
// };
//
// const styles = StyleSheet.create({
//     parent:{
//         flex: 1,
//         flexDirection: 'column'
//     },
//     child: {
//         flex: 3,
//         textAlign: 'center',
//         color: 'white',
//     }
// });
//
// const Exercise3D = () => {
//     return (
//         <View style={styles.Parent}>
//             <Text style={[styles.Child, { backgroundColor: 'powderblue', flex: 1 }]}>
//                 Child One
//             </Text>
//             <Text style={[styles.Child, { backgroundColor: 'skyblue', flex: 2 }]}>
//                 Child Two
//             </Text>
//             <Text style={[styles.Child, { backgroundColor: 'steelblue', flex: 3 }]}>
//                 Child Three
//             </Text>
//         </View>
//     );
// }
//
// const styles = StyleSheet.create({
//     Parent: {
//         flexDirection: 'row',
//         backgroundColor: '#F5fcff',
//         borderColor: '#0099AA',
//         borderWidth: 5,
//         marginTop: 30,
//     },
//     Child: {
//         borderWidth: 2,
//         textAlign: 'center',
//         fontSize: 24,
//     },
// });
//
// const Exercise3E = () => {
//     return (
//         <View style={styles.parent}>
//
//             <Text style={[styles.child, {backgroundColor: 'pink'}]}>Child One</Text>
//
//             <Text style={[styles.child, {backgroundColor: 'skyblue'}]}>Child Two</Text>
//
//             <Text style={[styles.child, {backgroundColor: 'coral'}]}>Child Three</Text>
//
//         </View>
//     );
// };
//
// const styles = StyleSheet.create({
//     parent:{
//         flex: 1,
//         flexDirection: 'column',
//         marginTop: 50,
//         height: 40,
//         justifyContent: 'space-between',
//
//     },
//     child: {
//         borderWidth: 2,
//         borderColor: 'black',
//         textAlign: 'center',
//         textAlignVertical: 'center',
//         color: 'black',
//         padding: 10,
//     }
// });
//
//
const Exercise4 = () => {
    return (
        <View style={styles.parent}>
            <Text style={[styles.child, {backgroundColor: 'purple'}]}>Square 1</Text>

            <Text style={[styles.child, {backgroundColor: 'skyblue'}]}>Square 2</Text>

            <Text style={[styles.child, {backgroundColor: 'pink'}]}>Square 3</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    child: {
        width: 100,
        height: 100,
        textAlign: 'center',
        textAlignVertical: 'center',
        color: 'white',
    },
});

export default Exercise4;

