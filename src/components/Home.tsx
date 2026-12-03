
import {
    View,
    Text,
    TextInput,
    Pressable,
    FlatList,
    StyleSheet,
    Alert,
    ActivityIndicator
} from 'react-native';

import {
    addList,
    fetchList,
    updateList,
    deleteList
} from '../reducers/listItemReducer';

import type { ListItem } from '../reducers/listItemReducer';

import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { useEffect, useState } from 'react';

export default function Home() {
    const dispatch = useDispatch<AppDispatch>();

    const { list, loading, error } = useSelector(
        (state: RootState) => state.listItems
    );

    const [formVisible, setFormVisible] = useState(false);
    const [name, setName] = useState('');
    const [qty, setQty] = useState('1');
    const [editingItem, setEditingItem] = useState<ListItem | null>(null);
    const [search, setSearch] = useState('');

    // FETCH ITEMS
    useEffect(() => {
        dispatch(fetchList());
    }, [dispatch]);

    // SEARCH ITEMS
    const filteredList = list.filter((item) =>
        item.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    // OPEN ADD FORM
    const openAddForm = () => {
        setEditingItem(null);
        setName('');
        setQty('1');
        setFormVisible(true);
    };

    // OPEN EDIT FORM
    const openEditForm = (item: ListItem) => {
        setEditingItem(item);
        setName(item.name);
        setQty(item.Qty.toString());
        setFormVisible(true);
    };

    // ADD OR UPDATE
    const handleSave = async () => {
        const quantity = Number(qty);

        if (!name.trim() || !Number.isInteger(quantity) || quantity <= 0) {
            Alert.alert(
                'Invalid Input',
                'Please enter an item name and a valid quantity.'
            );
            return;
        }

        try {
            if (editingItem) {
                await dispatch(
                    updateList({
                        ...editingItem,
                        name: name.trim(),
                        Qty: quantity
                    })
                ).unwrap();
            } else {
                await dispatch(
                    addList({
                        name: name.trim(),
                        Qty: quantity,
                        purchased: false
                    })
                ).unwrap();
            }

            setName('');
            setQty('1');
            setEditingItem(null);
            setFormVisible(false);
        } catch {
            Alert.alert('Error', 'Unable to save item.');
        }
    };

    // DELETE
    const handleDelete = async (id: number) => {
        try {
            await dispatch(deleteList(id)).unwrap();
        } catch {
            Alert.alert('Error', 'Unable to delete item.');
        }
    };

    // MARK AS PURCHASED
    const handlePurchased = async (item: ListItem) => {
        try {
            await dispatch(
                updateList({
                    ...item,
                    purchased: !item.purchased
                })
            ).unwrap();
        } catch {
            Alert.alert('Error', 'Unable to update item.');
        }
    };

    const purchasedCount = list.filter(
        (item) => item.purchased
    ).length;

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Shopping List</Text>

            <Text style={styles.subtitle}>
                Keep track of your shopping
            </Text>

            {/* PROGRESS */}
            <View style={styles.progressCard}>
                <Text style={styles.progressText}>
                    {purchasedCount} of {list.length} items purchased
                </Text>

                <View style={styles.progressBackground}>
                    <View
                        style={[
                            styles.progressFill,
                            {
                                width: `${
                                    list.length
                                        ? (purchasedCount / list.length) * 100
                                        : 0
                                }%`
                            }
                        ]}
                    />
                </View>
            </View>

            {/* ADD BUTTON */}
            {!formVisible && (
                <Pressable
                    style={styles.addButton}
                    onPress={openAddForm}
                >
                    <Text style={styles.buttonText}>
                        + Add Item
                    </Text>
                </Pressable>
            )}

            {/* ADD / EDIT FORM */}
            {formVisible && (
                <View style={styles.form}>

                    <Text style={styles.formTitle}>
                        {editingItem ? 'Edit Item' : 'Add New Item'}
                    </Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Item name (e.g. Tomatoes)"
                        value={name}
                        onChangeText={setName}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Quantity"
                        value={qty}
                        onChangeText={setQty}
                        keyboardType="number-pad"
                    />

                    <Pressable
                        style={[
                            styles.addButton,
                            loading && styles.disabled
                        ]}
                        onPress={handleSave}
                        disabled={loading}
                    >
                        <Text style={styles.buttonText}>
                            {loading
                                ? 'Saving...'
                                : editingItem
                                    ? 'Update Item'
                                    : 'Add Item'}
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.cancelButton}
                        onPress={() => {
                            setFormVisible(false);
                            setEditingItem(null);
                            setName('');
                            setQty('1');
                        }}
                    >
                        <Text style={styles.cancelText}>
                            Cancel
                        </Text>
                    </Pressable>

                </View>
            )}

            {/* SEARCH */}
            <TextInput
                style={styles.searchInput}
                placeholder="Search items..."
                value={search}
                onChangeText={setSearch}
                autoCapitalize="none"
            />

            {/* ITEM LIST */}
            <Text style={styles.sectionTitle}>My Items</Text>

            {loading && list.length === 0 ? (
                <ActivityIndicator
                    size="large"
                    color="#7545C8"
                />
            ) : filteredList.length === 0 ? (
                <Text style={styles.emptyText}>
                    {search.trim()
                        ? 'No matching items found.'
                        : 'Your shopping list is empty. Add your first item!'}
                </Text>
            ) : (
                <FlatList
                    data={filteredList}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                    renderItem={({ item }) => (
                        <View style={styles.itemCard}>

                            <Pressable
                                style={styles.itemInfo}
                                onPress={() => handlePurchased(item)}
                            >
                                <View style={styles.itemRow}>

                                    <View
                                        style={[
                                            styles.checkbox,
                                            item.purchased && styles.checked
                                        ]}
                                    >
                                        {item.purchased && (
                                            <Text style={styles.checkmark}>
                                                ✓
                                            </Text>
                                        )}
                                    </View>

                                    <View>
                                        <Text
                                            style={[
                                                styles.itemName,
                                                item.purchased && styles.purchased
                                            ]}
                                        >
                                            {item.name}
                                        </Text>

                                        <Text style={styles.quantity}>
                                            Quantity: {item.Qty}
                                        </Text>
                                    </View>

                                </View>
                            </Pressable>

                            <View style={styles.actions}>

                                <Pressable
                                    onPress={() => openEditForm(item)}
                                >
                                    <Text style={styles.edit}>Edit</Text>
                                </Pressable>

                                <Pressable
                                    onPress={() => handleDelete(item.id)}
                                >
                                    <Text style={styles.delete}>Delete</Text>
                                </Pressable>

                            </View>

                        </View>
                    )}
                />
            )}

            {error && (
                <Text style={styles.error}>{error}</Text>
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F6FF',
        padding: 20,
        paddingTop: 50
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#35205E'
    },
    subtitle: {
        fontSize: 14,
        color: '#777',
        marginTop: 5,
        marginBottom: 20
    },
    progressCard: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 14,
        marginBottom: 20
    },
    progressText: {
        color: '#35205E',
        fontWeight: '600',
        marginBottom: 10
    },
    progressBackground: {
        height: 8,
        backgroundColor: '#E9E1F7',
        borderRadius: 10,
        overflow: 'hidden'
    },
    progressFill: {
        height: 8,
        backgroundColor: '#7545C8',
        borderRadius: 10
    },
    addButton: {
        backgroundColor: '#7545C8',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16
    },
    form: {
        backgroundColor: '#FFF',
        padding: 18,
        borderRadius: 15,
        marginBottom: 25
    },
    formTitle: {
        fontSize: 19,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#35205E'
    },
    input: {
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 10,
        padding: 13,
        marginBottom: 12,
        fontSize: 15,
        color: '#333'
    },
    searchInput: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 10,
        padding: 13,
        marginBottom: 20,
        fontSize: 15,
        color: '#333'
    },
    cancelButton: {
        padding: 12,
        alignItems: 'center'
    },
    cancelText: {
        color: '#777',
        fontWeight: '600'
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#35205E',
        marginBottom: 15
    },
    emptyText: {
        textAlign: 'center',
        color: '#888',
        marginTop: 30
    },
    listContent: {
        paddingBottom: 30
    },
    itemCard: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    itemInfo: {
        flex: 1
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12
    },
    checkbox: {
        width: 22,
        height: 22,
        borderWidth: 2,
        borderColor: '#7545C8',
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center'
    },
    checked: {
        backgroundColor: '#7545C8'
    },
    checkmark: {
        color: '#FFF',
        fontWeight: 'bold'
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333'
    },
    quantity: {
        color: '#888',
        marginTop: 5
    },
    purchased: {
        textDecorationLine: 'line-through',
        color: '#999'
    },
    actions: {
        flexDirection: 'row',
        gap: 15
    },
    edit: {
        color: '#7545C8',
        fontWeight: '600'
    },
    delete: {
        color: '#D64545',
        fontWeight: '600'
    },
    disabled: {
        opacity: 0.5
    },
    error: {
        color: 'red',
        marginTop: 10
    }
});
